#!/bin/bash
# PostToolUse hook (Edit|Write|MultiEdit): 함께 고쳐야 하는 파일을 편집 직후 알려 준다 (차단 아님, 2026-12-25).
# 등록부: .claude/mirror-groups.json   Exit: 0 = 해당 없음 / 2 = 알림(stderr 가 Claude 에 전달)
INPUT=$(cat)
if python3 -c '' >/dev/null 2>&1; then PYBIN=python3; else PYBIN=python; fi
CLAUDE_HOOK_INPUT="$INPUT" REGISTRY="${CLAUDE_PROJECT_DIR:-.}/.claude/mirror-groups.json" PYTHONIOENCODING=utf-8 "$PYBIN" - <<'PY'
import json, os, sys
try:
    path = json.loads(os.environ["CLAUDE_HOOK_INPUT"])["tool_input"]["file_path"].replace("\\", "/").lower()
    groups = json.load(open(os.environ["REGISTRY"], encoding="utf-8"))["groups"]
except Exception:
    sys.exit(0)
notes = []
for group in groups:
    if any(path.endswith("/" + name.lower()) or path == name.lower() for name in group["edit"]):
        others = [name for name in group["also"] if not path.endswith("/" + name.lower())]
        notes.append(f"· {group['why']}\n  함께 확인: {', '.join(others)}")
if notes:
    print("[Harness] 함께 맞춰야 하는 파일이 있습니다.\n" + "\n".join(notes), file=sys.stderr)
    sys.exit(2)
PY
