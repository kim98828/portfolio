#!/bin/bash
# SessionStart hook: 보류·진행 중 작업 인계(HANDOFF) 문서 목록 주입
# matcher: startup|compact|resume
# 인계 문서 = 첫 줄에 마커가 있는 Markdown (규칙·템플릿: .claude/skills/handoff/SKILL.md)
#   <!-- HANDOFF: <작업 이름> | status: active | updated: YYYY-MM-DD -->
# 스캐너는 /todo 스킬과 공유: .claude/skills/todo/scan_handoffs.py

# Windows Store python3 stub 회피
python3 -c '' >/dev/null 2>&1 || python3() { command python "$@"; }

# 스캐너는 훅 위치 기준(테스트에서 CLAUDE_PROJECT_DIR 을 임시 폴더로 바꿔도 찾도록), 스캔 대상은 CLAUDE_PROJECT_DIR
SCANNER="$(cd "$(dirname "$0")/.." && pwd)/skills/todo/scan_handoffs.py"
[ -f "$SCANNER" ] || exit 0
PYTHONIOENCODING=utf-8 python3 "$SCANNER" --brief --root "$CLAUDE_PROJECT_DIR" 2>/dev/null
exit 0
