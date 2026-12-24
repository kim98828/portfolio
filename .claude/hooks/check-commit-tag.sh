#!/bin/bash
# PreToolUse hook (Bash|PowerShell): 한국어 태그가 없는 git commit 을 차단한다.
# Exit codes: 0 = allow, 2 = block (stderr 가 Claude 에 표시됨)
# 커밋 컨벤션 출처: .claude/commands/commit.md
# 명령 해석은 commit_lib.py 공용 — -F · heredoc · 줄바꿈 뒤 커밋 · PowerShell 까지 본다 (2026-12-25).

INPUT=$(cat)
case "$INPUT" in *commit*) ;; *) exit 0 ;; esac

# Windows 의 `python3` 는 Microsoft Store stub 일 수 있어 실제로 도는 쪽을 고른다.
if python3 -c '' >/dev/null 2>&1; then PYBIN=python3
elif python -c '' >/dev/null 2>&1; then PYBIN=python
else echo "[Harness] 경고: Python 인터프리터를 찾을 수 없음 — 커밋 검증 건너뜀" >&2; exit 0; fi

HOOKS="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MESSAGES=$(CLAUDE_HOOK_INPUT="$INPUT" PYTHONIOENCODING=utf-8 "$PYBIN" "$HOOKS/commit_lib.py" messages | tr -d '\r')
[ -z "$MESSAGES" ] && exit 0

while IFS=$'\t' read -r KIND MSG; do
  if [ "$KIND" = UNKNOWN ]; then
    echo "[Harness — 차단] 커밋 메시지를 읽을 수 없어 태그를 확인하지 못했습니다. -m \"[태그] 설명\" 이나 heredoc 으로 적어 주세요." >&2
    exit 2
  fi
  if [ -z "$MSG" ]; then
    cat >&2 <<'EOF'
[Harness — 차단] 커밋 메시지가 비어 있습니다.

필수 형식: [한국어태그] 설명
예시: git commit -m "[수정] 모바일 레이아웃 깨짐 수정"
EOF
    exit 2
  fi
  if ! [[ "$MSG" =~ ^\[[^]]+\][[:space:]]*[^[:space:]] ]]; then
    cat >&2 <<'EOF'
[Harness — 차단] 커밋 메시지 맨 앞에 [태그] 가 없습니다.

필수 형식: [한국어태그] 설명
사용 가능한 태그 (.claude/commands/commit.md):
  [기능]   새 기능 추가
  [수정]   버그 수정
  [문서]   문서 업데이트
  [스타일] CSS/UI 변경
  [리팩터] 구조 개선
  [콘텐츠] 포트폴리오 내용 업데이트
  [구조]   디렉토리/모듈 재구성
  [긴급]   긴급 핫픽스

예시: git commit -m "[콘텐츠] 경력 섹션에 신규 프로젝트 추가"
EOF
    exit 2
  fi
done <<< "$MESSAGES"
exit 0
