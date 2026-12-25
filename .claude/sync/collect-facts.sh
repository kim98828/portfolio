#!/bin/bash
# 원본 소스에서 측정 가능한 사실 수치를 다시 재고 src/data/facts.json 과 비교한다.
#   bash .claude/sync/collect-facts.sh            # 빠른 측정 (커밋 · 마커 · 커맨드 · 훅)
#   bash .claude/sync/collect-facts.sh --blame    # 엔진 마커를 줄 단위 blame 으로 본인 것만 셈 (수 분)
# 출력: 키 · 정본 값 · 측정값 · 상태(= 같음 / Δ 다름). 다르면 사용자 승인 후 facts.json 수정 → node scripts/facts.mjs apply
# 원칙: 본인 작업만 센다(author=kim98828). 팀 저장소라 타인 커밋이 섞여 있다.
# 이 파일은 커밋된다 — 내부 저장소 이름·마커 문자열을 쓰지 않고 자동 탐지한다(check-anon 대상).
# 2026-11-28 도입 — 이력서 수치가 2.5개월 동안 갱신되지 않은 채 블로그만 최신화되던 문제.

python3 -c '' >/dev/null 2>&1 || python3() { command python "$@"; }
PROJ="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
SRC=$(grep -v '^\s*#' "$PROJ/.claude/sync/source.txt" 2>/dev/null | head -1 | tr -d '\r')
[ -d "$SRC" ] || { echo "[collect-facts] source.txt 의 소스 경로가 없음: $SRC"; exit 1; }
AUTHOR="${FACTS_AUTHOR:-kim98828}"
BLAME=0; [ "$1" = "--blame" ] && BLAME=1

# 소스 루트와 그 아래 두 단계까지의 git 저장소들 (도구 폴더 안의 하위 저장소 포함)
REPOS=$(for r in "$SRC" "$SRC"/*/ "$SRC"/*/*/; do [ -e "$r/.git" ] && echo "${r%/}"; done)

commits=0; first=""
for r in $REPOS; do
  # 이름만 같고 메일이 다른 커밋(다른 PC 추정) · 임시 저장(stash) · 같은 시각과 제목의 중복은 세지 않는다
  n=$(git -C "$r" log --all --no-merges --format='%an|%ae|%at %s' | awk -F'|' -v A="$AUTHOR" '$1==A && index($2,A){sub(/^[^|]*\|[^|]*\|/,""); print}' |
      grep -vE '^[0-9]+ (index on|WIP on|untracked files on) ' | sort -u | wc -l)
  commits=$((commits + n))
  f=$(git -C "$r" log --all --author="$AUTHOR" --no-merges --format=%ad --date=short | tail -1)
  [ -n "$f" ] && { [ -z "$first" ] || [[ "$f" < "$first" ]]; } && first="$f"
done

# 엔진 저장소 = Engine/Source 가 있는 저장소. 마커 = "<이름> Engine Start" (수정 파일 레지스트리 규약)
ENG=$(for r in $REPOS; do [ -d "$r/Engine/Source" ] && echo "$r" && break; done)
MK='[A-Z][A-Za-z_]* Engine Start'
efiles=0; eblocks=0
if [ -n "$ENG" ]; then
  efiles=$(git -C "$ENG" grep -l -E "$MK" -- Engine 2>/dev/null | wc -l)
  eblocks=$(git -C "$ENG" grep -h -E "$MK" -- Engine 2>/dev/null | wc -l)
  if [ "$BLAME" = 1 ]; then
    BL=$(git -C "$ENG" grep -l -E "$MK" -- Engine | while read -r f; do
          git -C "$ENG" blame -w --line-porcelain -- "$f" 2>/dev/null |
          awk -v F="$f" '/^author /{a=substr($0,8)} /^\t.*[A-Z][A-Za-z_]* Engine Start/{print a "\t" F}'; done)
    eblocks=$(echo "$BL" | awk -F'\t' -v A="$AUTHOR" '$1==A' | wc -l)
    efiles=$(echo "$BL" | awk -F'\t' -v A="$AUTHOR" '$1==A{print $2}' | sort -u | wc -l)
  fi
fi
cmds=$(ls "$SRC/.claude/commands/"*.md 2>/dev/null | grep -vc '_category')
hooks=$(ls "$SRC/.claude/hooks/"*.sh 2>/dev/null | wc -l)

FACTS="$PROJ/src/data/facts.json" FIRST="$first" M_dnable_commits="$commits" M_engine_blocks="$eblocks" \
M_engine_files="$efiles" M_harness_commands="$cmds" M_harness_hooks="$hooks" BLAME="$BLAME" \
PYTHONIOENCODING=utf-8 python3 - <<'PYEOF'
import json, os, sys, datetime
sys.stdout.reconfigure(encoding="utf-8")
facts = json.load(open(os.environ["FACTS"], encoding="utf-8"))["facts"]
# Windows 는 환경변수 이름을 대문자로 바꾼다
m = {k[2:].lower(): int(v) for k, v in os.environ.items() if k.upper().startswith("M_") and v.strip().isdigit()}
first = os.environ.get("FIRST", "")
if first:
    d0 = datetime.date.fromisoformat(first); t = datetime.date.today()
    m["dnable_months"] = (t.year - d0.year) * 12 + (t.month - d0.month) - (1 if t.day < d0.day else 0)  # 꽉 찬 개월 수
if "xroom_commits" in facts and "dnable_commits" in m:
    m["total_commits"] = facts["xroom_commits"]["value"] + m["dnable_commits"]
print(f"{'키':<18}{'정본':>8}{'측정':>8}  상태")
diff = 0
for k, v in m.items():
    cur = facts.get(k, {}).get("value")
    st = "=" if cur == v else "Δ 다름"
    diff += cur != v
    print(f"{k:<18}{str(cur):>8}{v:>8}  {st}")
note = "" if os.environ.get("BLAME") == "1" else "  (엔진 마커는 전체 기준 — 본인 것만 세려면 --blame)"
print(f"\n측정 기준: 본인 첫 커밋 {first}{note}")
print("다른 값이 있으면: 사용자에게 보여주고 승인 → facts.json 수정 → node scripts/facts.mjs apply" if diff else "[collect-facts] 정본과 측정값 일치")
PYEOF
