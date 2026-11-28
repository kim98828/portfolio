#!/bin/bash
# 콘텐츠 표면(메인 · 이력서 2종 · 블로그 · 코드 데이터)별 마지막 수정일을 마지막 동기화일과 비교한다.
# /sync-dev 가 blogData 만 갱신하고 이력서·메인을 놓치는 일을 막기 위한 점검표.
#   bash .claude/sync/surface-report.sh
# ⚠ = 마지막 동기화(source-cursor.json) 이전에 마지막으로 수정됨 → 이번 동기화 내용을 반영해야 하는지 검토 대상
PROJ="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
cd "$PROJ" || exit 1
SYNC=$(grep -o '"last_synced_date": *"[0-9-]*"' .claude/sync/source-cursor.json | grep -o '[0-9]\{4\}-[0-9-]*')
PREV=$(git log -2 --format=%ad --date=short -- .claude/sync/source-cursor.json | tail -1)
echo "── 콘텐츠 표면 점검 (마지막 동기화 $SYNC, 그 전 동기화 $PREV) ──"
for f in index.html resume.html resume-product.html src/data/blogData.js src/data/codeData.js src/data/facts.json; do
  [ -f "$f" ] || continue
  d=$(git log -1 --format=%ad --date=short -- "$f")
  dirty=$(git status --porcelain -- "$f" | head -1)
  [ -n "$dirty" ] && d="(미커밋 변경)"
  mark="✓"
  if [ -z "$dirty" ] && [ -n "$PREV" ] && [[ "$d" < "$PREV" || "$d" == "$PREV" ]]; then mark="⚠ 동기화 2회 이상 미갱신"; fi
  printf "  %-26s %-14s %s\n" "$f" "$d" "$mark"
done
echo ""
node scripts/facts.mjs check 2>&1 | tail -3
echo "→ ⚠ 표면은 이번 동기화 성과를 반영할지 검토하고(요약 줄·수치·현직 설명), 초안에 함께 제안한다."
