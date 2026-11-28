#!/bin/bash
# UserPromptSubmit hook: 사용자 프롬프트에서 교정/확인 키워드를 감지해
# 피드백 축적 지시 텍스트를 주입한다 (UserPromptSubmit 의 stdout 은 컨텍스트로 들어간다).
# stdin: JSON { prompt: "..." }  ← 공식 필드명은 `prompt`
#   2026-11-28 수정: 기존 코드가 존재하지 않는 `user_prompt` 를 읽어 항상 빈 문자열 →
#   6월 이후 훅이 한 번도 동작하지 않았음 (스모크 테스트도 같은 잘못된 필드를 넣어 통과했음).
#   자동화 플랫폼 쪽은 2026-11-04 에 같은 버그를 고쳤는데 포팅이 누락됐다.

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
print(d.get('prompt') or d.get('user_prompt') or '')
" 2>/dev/null)

[ -z "$PROMPT" ] && exit 0

# 슬래시 커맨드 호출(/commit 등)은 교정이 아님 → 스킵
case "$PROMPT" in
  /*) exit 0 ;;
esac

# 500자 이상이면 새 작업 지시일 가능성 높음 → 스킵
PROMPT_LEN=${#PROMPT}
[ "$PROMPT_LEN" -gt 500 ] && exit 0

# 백틱(`) 안의 내용은 코드이므로 제거 후 검사
CLEAN_PROMPT=$(echo "$PROMPT" | sed 's/`[^`]*`//g')

# ── 언어 교정: 한국어로 답하지 않았을 때 (2026-11-28, "뭐라는거야 한국말로 대답해") ──
LANG_PATTERNS="뭐라는|무슨 ?소리|무슨 ?말이|못 ?알아듣|한국말|한국어로|한글로|영어로 ?(하지|말|쓰지)"
if echo "$CLEAN_PROMPT" | grep -qE "$LANG_PATTERNS"; then
  echo "[$(date '+%F %T')] correction detected (language)" >> "$CLAUDE_PROJECT_DIR/.claude/harness.log" 2>/dev/null
  cat <<'INJECT'
[Harness — 필수] 언어/전달 교정 감지됨. 응답은 반드시 한국어로 (CLAUDE.md "응답 언어").
1. 직전 답변을 한국어로 다시, 더 짧고 쉬운 말로 전달한다 (코드·경로·식별자만 원문).
2. 같은 응답 안에서 feedback 엔트리 제안 — workflow.md 의 "응답은 한국어로" 엔트리가 있으면 confidence +1 · validated 갱신 제안.
INJECT
  exit 0
fi

# ── 부정 교정 키워드 ──
NEGATIVE_PATTERNS="하지마|하지 마|안돼|안 돼|그게 아니라|다시 해|잘못|틀렸|그렇게 말고|아까 말한|똑바로|제대로|왜 .*했|하라고 했|원복"
if echo "$CLEAN_PROMPT" | grep -qE "$NEGATIVE_PATTERNS"; then
  echo "[$(date '+%F %T')] correction detected (negative)" >> "$CLAUDE_PROJECT_DIR/.claude/harness.log" 2>/dev/null
  cat <<'INJECT'
[Harness — 필수] 사용자 교정 감지됨.
⛔ 이 지시를 무시하면 안 됩니다. 현재 응답에 반드시 포함하세요.

1. 먼저 사용자의 교정에 대응 (수정/원복 등).
2. 대응 직후, 같은 응답 안에서 feedback 추가를 제안:
   "feedback에 추가할까요?" + 엔트리 초안 제시.

엔트리 형식 (모든 필드 필수):
### [주제] — confidence: 1/5, validated: YYYY-MM-DD
**Context**: 어떤 상황에서 발생
**Pattern**: 올바른 접근법
**Anti-pattern**: 잘못된 접근법
**Why**: 근본 원인
**Author**: (git username)

카테고리: HTML/CSS/JS/모듈 → web.md | 배포/Pages/Apps Script → deploy.md | 프로세스/커밋/워크플로우/하네스 → workflow.md
기존 엔트리에 이미 있으면 confidence +1, validated 날짜 갱신을 제안.
INJECT
  exit 0
fi

# ── 긍정 확인 키워드 ──
POSITIVE_PATTERNS="맞아|좋아|그래 그거야|정확해|그게 맞|잘했|완벽"
# 질문("~맞아?", "~맞는지")은 확인이 아니라 검증 요청이다 (2026-11-28 오탐: "업데이트가 잘 되고 있는 건 맞아?")
if echo "$CLEAN_PROMPT" | grep -qE "$POSITIVE_PATTERNS" && ! echo "$CLEAN_PROMPT" | grep -qE "(맞아|좋아|정확해|그게 맞)[^ ]{0,3}\?|맞는지|맞나"; then
  # 200자 미만: "맞아, 그리고 X도..." 같은 긴 확인도 포착 (긴 새 작업지시는 위 500자 컷에서 제외)
  if [ "$PROMPT_LEN" -lt 200 ]; then
    echo "[$(date '+%F %T')] confirmation detected (positive)" >> "$CLAUDE_PROJECT_DIR/.claude/harness.log" 2>/dev/null
    cat <<'INJECT'
[Harness] 사용자 확인 감지됨 (긍정).
지시: 방금 확인된 접근법이 비자명한(non-obvious) 패턴이라면 해당 카테고리 feedback 파일(web/deploy/workflow.md)에 validated pattern 엔트리를 제안하세요.
자명한 일반 코딩은 제안하지 마세요.
기존 엔트리가 있으면 confidence +1, validated 날짜 갱신만 제안.
"feedback에 추가할까요?" 물어보세요.
INJECT
    exit 0
  fi
fi

exit 0
