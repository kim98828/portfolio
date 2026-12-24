#!/bin/bash
# PreToolUse hook (Bash|PowerShell): 검증을 통과하지 않은 내용은 커밋하지 못하게 막는다 (2026-12-25).
# 무거운 검사는 여기서 돌리지 않는다 — `npm run verify` 가 남긴 도장(내용 해시)이 지금 파일과 같은지만 본다.
# 검증 뒤에 파일을 한 글자라도 고치면 해시가 달라져 다시 검증해야 한다.
# Exit codes: 0 = allow, 2 = block

INPUT=$(cat)
case "$INPUT" in *commit*) ;; *) exit 0 ;; esac
if python3 -c '' >/dev/null 2>&1; then PYBIN=python3; else PYBIN=python; fi

PROJ="${CLAUDE_PROJECT_DIR:-.}"
HOOKS="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FILES=$(CLAUDE_HOOK_INPUT="$INPUT" PYTHONIOENCODING=utf-8 "$PYBIN" "$HOOKS/commit_lib.py" files) || {
  echo "[Harness — 차단] 커밋할 파일을 알아내지 못했습니다. git add 와 git commit 을 간단한 형태로 나눠 실행하세요." >&2; exit 2; }
[ -z "$FILES" ] && exit 0

OUT=$(cd "$PROJ" && printf '%s\n' "$FILES" | node scripts/verify.mjs --stamp-check 2>&1); RC=$?
[ "$RC" = 0 ] && exit 0
{
  echo "[Harness — 차단] 커밋 전 검증이 필요합니다."
  echo "$OUT"
  echo ""
  echo "조치: npm run verify 를 먼저 (커밋과 다른 명령으로) 실행해 통과시킨 뒤 다시 커밋하세요."
} >&2
echo "[$(date '+%F %T')] BLOCK commit without verify" >> "$PROJ/.claude/harness.log" 2>/dev/null
exit 2
