#!/bin/bash
# 하네스 스모크 테스트 — 각 훅에 샘플 JSON 을 주입해 exit code / 출력을 검증한다.
# 실행: bash .claude/tests/harness-smoke.sh
# 종료코드: 0 = 전부 통과, 1 = 실패 있음

HOOKS="$(cd "$(dirname "$0")/.." && pwd)/hooks"
export CLAUDE_PROJECT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

PASS=0; FAIL=0
ok()   { echo "  ✅ $1"; PASS=$((PASS+1)); }
bad()  { echo "  ❌ $1"; FAIL=$((FAIL+1)); }

# run <hook> <json> ; sets RC, OUT
run() {
  OUT=$(echo "$2" | bash "$HOOKS/$1" 2>&1); RC=$?
}

echo "── check-commit-tag.sh ──"
run check-commit-tag.sh '{"tool_input":{"command":"git commit -m \"[수정] 버그\""}}'
[ "$RC" = 0 ] && ok "태그 있는 커밋 통과" || bad "태그 있는 커밋이 차단됨 (rc=$RC)"
run check-commit-tag.sh '{"tool_input":{"command":"git commit -m \"fix bug\""}}'
[ "$RC" = 2 ] && ok "태그 없는 커밋 차단" || bad "태그 없는 커밋이 통과됨 (rc=$RC)"
run check-commit-tag.sh '{"tool_input":{"command":"ls -la"}}'
[ "$RC" = 0 ] && ok "비커밋 명령 통과" || bad "비커밋 명령이 차단됨 (rc=$RC)"

echo "── check-secrets.sh ──"
run check-secrets.sh '{"tool_input":{"command":"ls -la"}}'
[ "$RC" = 0 ] && ok "비커밋 명령 통과" || bad "비커밋 명령이 차단됨 (rc=$RC)"
# 비밀키 차단은 staged diff 에 의존하므로 단위 검증: 패턴 매칭만 직접 확인.
# 예시 토큰은 런타임에 조립한다 — 이 테스트 파일 자체가 check-secrets 에 걸리지 않도록 리터럴을 두지 않음.
FAKE_TOK="ntn_$(printf 'a%.0s' $(seq 1 30))"
echo "+NOTION_KEY=$FAKE_TOK" | grep -qEi 'ntn_[A-Za-z0-9]{20,}' \
  && ok "Notion 토큰 정규식 매칭" || bad "Notion 토큰 정규식 불일치"
echo "+const x = 1" | grep -qEi 'ntn_[A-Za-z0-9]{20,}' \
  && bad "정상 코드 오탐" || ok "정상 코드 오탐 없음"

echo "── bash-failure-analyzer.sh (실제 페이로드: 최상위 error) ──"
run bash-failure-analyzer.sh '{"tool_name":"Bash","tool_input":{"command":"dir"},"error":"bash: dir: command not found"}'
echo "$OUT" | grep -q "Windows 명령" && ok "Windows 명령 패턴 탐지" || bad "Windows 명령 패턴 미탐지"
echo "$OUT" | grep -q '"additionalContext"' && ok "additionalContext JSON 출력" || bad "JSON 출력 아님 (Claude 에 안 보임)"
run bash-failure-analyzer.sh '{"tool_name":"Bash","tool_input":{"command":"git push"},"error":"! [rejected] main -> main (non-fast-forward)"}'
echo "$OUT" | grep -q "push 거부" && ok "push 거부 패턴 탐지" || bad "push 거부 패턴 미탐지"
run bash-failure-analyzer.sh '{"tool_name":"Bash","tool_input":{"command":"sleep 99"},"error":"interrupted","is_interrupt":true}'
[ -z "$OUT" ] && ok "사용자 중단은 무시" || bad "사용자 중단에 반응"

echo "── detect-user-correction.sh (실제 페이로드: prompt) ──"
run detect-user-correction.sh '{"prompt":"그게 아니라 다시 해"}'
echo "$OUT" | grep -q "교정 감지" && ok "부정 교정 탐지" || bad "부정 교정 미탐지"
run detect-user-correction.sh '{"prompt":"맞아 좋아"}'
echo "$OUT" | grep -q "확인 감지" && ok "긍정 확인 탐지" || bad "긍정 확인 미탐지"
run detect-user-correction.sh '{"prompt":"뭐라는거야 한국말고대답해"}'
echo "$OUT" | grep -q "언어/전달 교정" && ok "언어 교정 탐지" || bad "언어 교정 미탐지"
run detect-user-correction.sh '{"prompt":"/commit 안돼"}'
[ -z "$OUT" ] && ok "슬래시 커맨드 무시" || bad "슬래시 커맨드 오탐"
run detect-user-correction.sh '{"prompt":"index.html 의 헤더를 수정해줘"}'
[ -z "$OUT" ] && ok "일반 프롬프트 무반응" || bad "일반 프롬프트 오탐"

echo "── detect-handoff-request.sh ──"
run detect-handoff-request.sh '{"prompt":"시간상 오늘은 여기까지 하자"}'
echo "$OUT" | grep -q "HANDOFF" && ok "중단 신호 탐지" || bad "중단 신호 미탐지"
run detect-handoff-request.sh '{"prompt":"docs/role-lens 문서 보고 이어서 진행해줘"}'
echo "$OUT" | grep -q "RESUME" && ok "재개 신호 탐지" || bad "재개 신호 미탐지"
run detect-handoff-request.sh '{"prompt":"backlog 에 보류로 적어줘"}'
[ -z "$OUT" ] && ok "backlog '보류' 오탐 없음" || bad "backlog '보류' 오탐"

echo "── handoff-index.sh / scan_handoffs.py ──"
TMPH=$(mktemp -d); TMPH=$(cygpath -m "$TMPH" 2>/dev/null || echo "$TMPH"); mkdir -p "$TMPH/docs/x"  # Windows python 은 /tmp 경로를 못 읽음
printf '<!-- HANDOFF: 테스트 작업 | status: active | updated: 2026-01-01 -->\n# t\n## 다음 작업\n### 1. 첫 항목\n## 고민 기록\n### 2026-01-01 · 시작\n' > "$TMPH/docs/x/README.md"
OUT=$(CLAUDE_PROJECT_DIR="$TMPH" bash "$HOOKS/handoff-index.sh" </dev/null)
echo "$OUT" | grep -q "테스트 작업" && echo "$OUT" | grep -q "첫 항목" && ok "인계 문서 목록 주입" || bad "인계 문서 미탐지 ($OUT)"
rm -rf "$TMPH"

echo "── bash-failure-analyzer.sh 오탐 방지 ──"
run bash-failure-analyzer.sh '{"tool_name":"Bash","tool_input":{"command":"bash t.sh"},"error":"── check-secrets.sh ── 태그 없는 커밋 차단 ... 결과: 1 실패"}'
echo "$OUT" | grep -q "훅 차단" && bad "일반 출력의 '태그·차단' 문구를 훅 차단으로 오탐" || ok "훅 차단 오탐 없음"
run bash-failure-analyzer.sh '{"tool_name":"Bash","tool_input":{"command":"git commit -m x"},"error":"[Harness — 차단] 커밋 메시지 맨 앞에 [태그] 가 없습니다."}'
echo "$OUT" | grep -q "커밋 태그 훅 차단" && ok "실제 태그 차단 탐지" || bad "실제 태그 차단 미탐지"

echo "── check-commit-tag.sh 오탐 방지 (heredoc · 문자열 안의 git commit) ──"
run check-commit-tag.sh '{"tool_input":{"command":"python - <<EOF\nprint(\"git commit -m x\")\nEOF"}}'
[ "$RC" = 0 ] && ok "heredoc 안 git commit 통과" || bad "heredoc 안 git commit 차단 (rc=$RC)"
run check-commit-tag.sh '{"tool_input":{"command":"echo \"git commit -m nope\""}}'
[ "$RC" = 0 ] && ok "문자열 안 git commit 통과" || bad "문자열 안 git commit 차단 (rc=$RC)"
run check-commit-tag.sh '{"tool_input":{"command":"cd x && git -C . commit -m \"no tag\""}}'
[ "$RC" = 2 ] && ok "&& 뒤 git -C commit 태그 없음 차단" || bad "&& 뒤 태그 없는 커밋 통과 (rc=$RC)"
run check-commit-tag.sh '{"tool_input":{"command":"git add a && git commit -m \"[문서] 정리\""}}'
[ "$RC" = 0 ] && ok "&& 뒤 태그 있는 커밋 통과" || bad "태그 있는 커밋 차단 (rc=$RC)"

run detect-user-correction.sh '{"prompt":"업데이트가 잘 되고 있는 건 맞아?"}'
[ -z "$OUT" ] && ok "질문형 '맞아?' 는 긍정 확인 아님" || bad "질문형 '맞아?' 를 긍정 확인으로 오탐"

echo "── facts.mjs (수치 정본 ↔ 표면) ──"
TMPF=$(mktemp -d); TMPF=$(cygpath -m "$TMPF" 2>/dev/null || echo "$TMPF"); mkdir -p "$TMPF/src/data"
printf '{"facts":{"n":{"value":1434,"label":"t"}}}' > "$TMPF/src/data/facts.json"
printf '<p><span data-fact="n">1,434</span> <b data-fact="n" data-fmt="{}+">1,434+</b></p>' > "$TMPF/index.html"
(cd "$TMPF" && node "$CLAUDE_PROJECT_DIR/scripts/facts.mjs" check >/dev/null 2>&1); [ $? = 0 ] && ok "정본과 같은 표면 통과" || bad "일치하는 표면을 불일치로 판정"
printf '<p><span data-fact="n">1,010</span></p>' > "$TMPF/resume.html"
(cd "$TMPF" && node "$CLAUDE_PROJECT_DIR/scripts/facts.mjs" check >/dev/null 2>&1); [ $? = 1 ] && ok "낡은 수치 검출(exit 1)" || bad "낡은 수치 미검출"
(cd "$TMPF" && node "$CLAUDE_PROJECT_DIR/scripts/facts.mjs" apply >/dev/null 2>&1 && node "$CLAUDE_PROJECT_DIR/scripts/facts.mjs" check >/dev/null 2>&1); [ $? = 0 ] && grep -q '>1,434<' "$TMPF/resume.html" && ok "apply 로 표면 갱신" || bad "apply 후에도 불일치"
rm -rf "$TMPF"

echo "── 회귀: 훅이 공식 필드명을 읽는가 ──"
grep -q "d.get('prompt')" "$HOOKS/detect-user-correction.sh" && ok "detect-user-correction: prompt 필드" || bad "detect-user-correction 이 prompt 를 안 읽음"
grep -q "d.get('prompt')" "$HOOKS/detect-handoff-request.sh" && ok "detect-handoff-request: prompt 필드" || bad "detect-handoff-request 가 prompt 를 안 읽음"
grep -q 'd.get("error")' "$HOOKS/bash-failure-analyzer.sh" && ok "bash-failure-analyzer: error 필드" || bad "bash-failure-analyzer 가 error 를 안 읽음"

echo "── session-stop.sh ──"
run session-stop.sh '{"stop_hook_active":false}'
[ "$RC" = 0 ] && ok "정상 종료(exit 0, 정지 차단 안 함)" || bad "exit 0 아님 (rc=$RC)"
run session-stop.sh '{"stop_hook_active":true}'
[ "$RC" = 0 ] && [ -z "$OUT" ] && ok "재진입 시 조용히 종료" || bad "재진입 가드 실패"

SYNC="$(cd "$(dirname "$0")/.." && pwd)/sync"
# 격리된 임시 프로젝트에 매핑을 깔고 실제 스크립트를 호출한다
TMPD=$(mktemp -d); mkdir -p "$TMPD/.claude/sync"
printf 'SECRETNAME\t익명플랫폼\n' > "$TMPD/.claude/sync/anonymize-map.tsv"

echo "── sync: anonymize.sh ──"
OUT=$(echo "프로젝트 SECRETNAME 출시" | CLAUDE_PROJECT_DIR="$TMPD" bash "$SYNC/anonymize.sh")
{ echo "$OUT" | grep -q "익명플랫폼" && ! echo "$OUT" | grep -q "SECRETNAME"; } \
  && ok "매핑 치환 동작" || bad "매핑 치환 실패 ($OUT)"

echo "── sync: check-anon.sh ──"
echo "여기에 SECRETNAME 노출" > "$TMPD/draft.txt"
CLAUDE_PROJECT_DIR="$TMPD" bash "$SYNC/check-anon.sh" "$TMPD/draft.txt" >/dev/null 2>&1
[ $? = 2 ] && ok "미익명화 명칭 차단(exit 2)" || bad "미익명화 명칭 미차단"
echo "여기는 익명플랫폼 이야기" > "$TMPD/clean.txt"
CLAUDE_PROJECT_DIR="$TMPD" bash "$SYNC/check-anon.sh" "$TMPD/clean.txt" >/dev/null 2>&1
[ $? = 0 ] && ok "깨끗한 텍스트 통과(exit 0)" || bad "깨끗한 텍스트 오차단"
printf 'ABBR	약어표기
' >> "$TMPD/.claude/sync/anonymize-map.tsv"
echo '<g transform="xabbrx(1)">' > "$TMPD/word.txt"
CLAUDE_PROJECT_DIR="$TMPD" bash "$SYNC/check-anon.sh" "$TMPD/word.txt" >/dev/null 2>&1
[ $? = 0 ] && ok "대문자 약어: 영단어 속 부분문자열 오탐 없음" || bad "대문자 약어가 영단어 속에서 오탐"
echo 'ABBRToon 그리고 abbr://x' > "$TMPD/abbr.txt"
CLAUDE_PROJECT_DIR="$TMPD" bash "$SYNC/check-anon.sh" "$TMPD/abbr.txt" >/dev/null 2>&1
[ $? = 2 ] && ok "대문자 약어: 합성어·소문자 단독 사용은 차단" || bad "대문자 약어 합성어/소문자 사용 미차단"
rm -rf "$TMPD"

echo ""
echo "결과: $PASS 통과 / $FAIL 실패"
[ "$FAIL" = 0 ] || exit 1
