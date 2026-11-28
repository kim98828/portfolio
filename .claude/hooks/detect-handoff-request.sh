#!/bin/bash
# UserPromptSubmit hook: 작업 중단·인계·재개 요청 감지 → 저장소 인계(HANDOFF) 문서 절차 주입
# stdin: JSON { prompt: "..." }
# 정본 절차: .claude/skills/handoff/SKILL.md · .claude/skills/todo/SKILL.md

# Windows Store python3 stub 회피
python3 -c '' >/dev/null 2>&1 || python3() { command python "$@"; }

INPUT=$(cat)
PROMPT=$(CLAUDE_HOOK_INPUT="$INPUT" PYTHONIOENCODING=utf-8 python3 -c "
import sys, os, json
sys.stdout.reconfigure(encoding='utf-8')
try:
    d = json.loads(os.environ.get('CLAUDE_HOOK_INPUT', '{}'))
except Exception:
    d = {}
print(d.get('prompt') or '')
" 2>/dev/null)

[ -z "$PROMPT" ] && exit 0
case "$PROMPT" in
  /*) exit 0 ;;
esac
[ "${#PROMPT}" -gt 500 ] && exit 0

CLEAN_PROMPT=$(echo "$PROMPT" | sed 's/`[^`]*`//g')

# 중단 신호 — "폐기"·"보류" 단독은 backlog 상태값(deferred=보류)과 겹쳐 오탐 → 작업 맥락과 묶어서만
STOP_PATTERNS="(시간|일정)(상|이 ?(없|부족|모자|촉박|빠듯))|못 ?끝낼|못 ?끝내|끝내기 ?(어렵|힘들)|(오늘|이번 ?주)(는|은)? ?(여기|이까지|이만)|여기까지 ?(하자|만)|그만 ?하자|(작업|개발|구현|이거|이건|이 ?기능).{0,12}(폐기|포기|접|중단|보류)"
# 인계 신호
HANDOFF_PATTERNS="다음에.*(이어|하자|작업|진행)|내일.*(이어|하자|진행)|인수인계|인계|이어받|설명 ?안 ?해도|이어(갈|나갈) ?수 ?있(게|도록)|정리해.*(다음|나중)|(다음|나중).*정리해"
# 재개 신호
RESUME_PATTERNS="(문서|README|readme|인계).*(보고|읽고|참고).*(이어|진행|계속)|이어서 ?(진행|하자|해 ?줘)|하던 ?(거|작업|것) ?(이어|계속)|보류(된|한)? ?(거|작업).*(뭐|있|찾|진행)|남은 ?(작업|일).*(뭐|있)|할 ?일 ?뭐"

handoff_block() {
  cat <<'INJECT'
[Harness — HANDOFF] 작업 중단·인계 신호 감지 → 폐기하지 말고 인계 문서로 남긴다 (/handoff)
1. 작업 폴더 README.md 첫 줄 마커 생성/갱신: <!-- HANDOFF: <작업> | status: active | updated: YYYY-MM-DD -->
2. ## 고민 기록 에 이번 세션 블록 추가가 최우선 — 시도 · 판단과 이유 · 버린 대안 · 막힌 점 (기존 기록은 지우지 않음)
3. 현황표(✅/⏳/❌) · 다음 작업(문제·할 일·완료 기준) 갱신. 회사 소스 내용은 익명 표기 + check-anon
4. 빌드를 깨지 않는 미완성 코드 + 문서를 함께 커밋([문서] 태그). 푸시는 사용자 확인 (main = 배포)
5. 메모리에는 상태를 복제하지 않는다 (경로 포인터만)
INJECT
}

if echo "$CLEAN_PROMPT" | grep -qE "$STOP_PATTERNS"; then
  echo "(신호: 일정·시간상 중단 — 진행 여부는 사용자가 결정, 멈추면 아래 절차로 남긴다)"
  handoff_block
  exit 0
fi

if echo "$CLEAN_PROMPT" | grep -qE "$HANDOFF_PATTERNS"; then
  handoff_block
  exit 0
fi

if echo "$CLEAN_PROMPT" | grep -qE "$RESUME_PATTERNS"; then
  cat <<'INJECT'
[Harness — RESUME] 작업 재개·보류 업무 요청 감지 (/todo)
1. 세션 시작 시 주입된 "Active handoffs" 목록 또는 언급된 폴더 README.md 를 처음부터 읽는다 — 특히 ## 고민 기록(이미 실패한 길)
2. git fetch → git log HEAD..origin/main 으로 새 커밋 확인
3. "다음 작업" 첫 미완료 항목부터 (⏳ 선행 조건 · 미결정 항목은 사용자에게 먼저 확인)
4. 단계마다 고민 기록 · 현황 · 다음 작업 · updated 를 그 단계 코드와 같은 커밋에
INJECT
fi

exit 0
