"""보류된 업무 스캐너 — 저장소의 작업 인계(HANDOFF) 문서에서 남은 일을 모은다.

인계 문서 = 첫 400자 안에 마커가 있는 Markdown (규칙: .claude/skills/handoff/SKILL.md)
    <!-- HANDOFF: <작업 이름> | status: active | updated: YYYY-MM-DD | lead: <책임자> -->

사람 표기 — author·owner 는 **git 이력이 우선**(손으로 적은 값은 낡는다), 미커밋 문서만 마커 값
  · author = 최초 작성자 — 이 문서를 처음 커밋한 사람 (`git log --follow` 의 첫 커밋)
  · owner  = 마지막 인수자 — 지금 손에 쥔 사람 (마지막으로 이 문서를 커밋한 사람)
  · lead   = 책임자 — 마감(status: done)을 판단할 사람. git 으로 알 수 없어 마커에만 적는다

모으는 것
  · `## 다음 작업` 섹션의 `### N. 제목` 항목 (진행 순서 = 문서 순서)
  · `## 현황` 표에서 ❌(미착수) · ⏳(대기) 인 행
  · 같은 폴더 Markdown 들의 미체크 체크박스 `- [ ]` 개수 (사람이 할 운영 작업 등)
  · `## 고민 기록` 의 기록 블록 수와 마지막 블록 제목 (고민한 흔적 — 가장 중요한 자산)

사용
  python scan_handoffs.py            # 전체 (/todo)
  python scan_handoffs.py --brief    # 한 줄 요약 (SessionStart 훅)
  python scan_handoffs.py --all      # status: done · paused 까지
  python scan_handoffs.py --root <저장소 루트>

표준 라이브러리만 (zero-install).
"""

from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from dataclasses import dataclass, field
from pathlib import Path

SEARCH_ROOTS = ("docs", ".claude", "scripts", "src")  # 포트폴리오 저장소 (.private/ 는 비공개라 제외)
SKIP_DIRECTORIES = {".git", "node_modules", "__pycache__", ".venv", "Intermediate", "Binaries", "Saved",
                    "DerivedDataCache", "dist", "capabilities"}
MAX_DEPTH = 5
MARKER = re.compile(r"<!--\s*HANDOFF:\s*(?P<title>[^|]+?)\s*(?P<fields>(?:\|[^|>]*)*)-->")
MARKER_FIELD = re.compile(r"\|\s*(\w+)\s*:\s*([^|]*?)\s*(?=\||$)")
THINKING_SECTION = re.compile(r"^##\s+고민 기록", re.M)
NEXT_SECTION = re.compile(r"^##\s+다음 작업", re.M)
SECTION = re.compile(r"^##\s+", re.M)
NEXT_ITEM = re.compile(r"^###\s+(.+?)\s*$", re.M)
STATUS_SECTION = re.compile(r"^##\s+현황", re.M)
OPEN_STATUS_ROW = re.compile(r"^\|\s*([^|]+?)\s*\|\s*(❌|⏳)[^|]*\|\s*([^|]*?)\s*\|", re.M)
UNCHECKED = re.compile(r"^\s*[-*]\s+\[ \]\s+(.+)$", re.M)


@dataclass
class Handoff:
    title: str
    status: str
    updated: str
    path: str
    author: str = ""
    owner: str = ""
    lead: str = ""
    thinking_entries: list[str] = field(default_factory=list)
    next_items: list[str] = field(default_factory=list)
    open_rows: list[tuple[str, str, str]] = field(default_factory=list)
    unchecked: dict[str, int] = field(default_factory=dict)


def _section(text: str, header: re.Pattern) -> str:
    match = header.search(text)
    if not match:
        return ""
    rest = text[match.end():]
    following = SECTION.search(rest)
    return rest[:following.start()] if following else rest


def git_committers(path: Path) -> tuple[str, str]:
    """(최초 커밋한 사람, 마지막으로 커밋한 사람). 파일이 속한 저장소에서 조회."""
    try:
        result = subprocess.run(
            ["git", "-C", str(path.parent), "log", "--follow", "--format=%an", "--", path.name],
            capture_output=True, text=True, encoding="utf-8", timeout=5,
        )
    except (OSError, subprocess.SubprocessError):
        return "", ""
    names = [line.strip() for line in result.stdout.splitlines() if line.strip()]
    return (names[-1], names[0]) if names else ("", "")


def parse_handoff(path: Path, root: Path) -> Handoff | None:
    try:
        text = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        return None
    marker = MARKER.search(text[:400])
    if not marker:
        return None
    fields = {key.lower(): value for key, value in MARKER_FIELD.findall(marker.group("fields"))}
    handoff = Handoff(
        title=marker.group("title").strip(),
        status=(fields.get("status") or "active").lower(),
        updated=fields.get("updated", ""),
        path=path.relative_to(root).as_posix(),
        author=fields.get("author", ""),
        owner=fields.get("owner", ""),
        lead=fields.get("lead", ""),
    )
    first_committer, last_committer = git_committers(path)
    handoff.author = first_committer or handoff.author
    handoff.owner = last_committer or handoff.owner
    handoff.thinking_entries = NEXT_ITEM.findall(_section(text, THINKING_SECTION))
    handoff.next_items = NEXT_ITEM.findall(_section(text, NEXT_SECTION))
    handoff.open_rows = [(area, mark, note) for area, mark, note in
                         OPEN_STATUS_ROW.findall(_section(text, STATUS_SECTION))]
    for sibling in sorted(path.parent.glob("*.md")):
        try:
            count = len(UNCHECKED.findall(sibling.read_text(encoding="utf-8")))
        except (OSError, UnicodeDecodeError):
            continue
        if count:
            handoff.unchecked[sibling.relative_to(root).as_posix()] = count
    return handoff


def find_handoffs(root: Path) -> list[Handoff]:
    found: list[Handoff] = []
    for relative_root in SEARCH_ROOTS:
        base = root / relative_root
        if not base.is_dir():
            continue
        base_depth = len(base.parts)
        for directory, subdirectories, files in os.walk(base):
            if len(Path(directory).parts) - base_depth >= MAX_DEPTH:
                subdirectories[:] = []
            subdirectories[:] = [name for name in subdirectories if name not in SKIP_DIRECTORIES]
            for name in files:
                if name.lower().endswith(".md"):
                    handoff = parse_handoff(Path(directory) / name, root)
                    if handoff:
                        found.append(handoff)
    found.sort(key=lambda handoff: handoff.updated, reverse=True)
    return found


def print_brief(handoffs: list[Handoff]) -> None:
    if not handoffs:
        return
    print()
    print("Active handoffs (보류·진행 중 작업 인계 문서 — 저장소가 정본, 메모리 아님. 전체 목록 /todo):")
    for handoff in handoffs[:10]:
        first = handoff.next_items[0] if handoff.next_items else "다음 작업 섹션 없음"
        who = f" · 인수 {handoff.owner}" if handoff.owner else ""
        print(f"  [{handoff.updated or '?'}] {handoff.title}{who} → {handoff.path}  · 다음: {first}")
    print("  · '<작업/폴더> 문서 보고 이어서' → 그 문서 → git fetch(다른 PC 커밋) → 다음 작업 첫 미완료 항목")
    print("  · 이어받으면 ## 고민 기록(이미 실패한 길)부터. 단계마다 고민 기록·현황·다음 작업·updated 를 그 단계 코드와 같은 커밋에 (/handoff)")


def print_full(handoffs: list[Handoff]) -> None:
    if not handoffs:
        print("보류된 작업 인계 문서가 없습니다 (HANDOFF 마커 문서 0건).")
        return
    for index, handoff in enumerate(handoffs, 1):
        print(f"## {index}. {handoff.title}  [{handoff.status} · updated {handoff.updated or '?'}]")
        print(f"   문서: {handoff.path}")
        print(f"   최초 작성: {handoff.author or '(미커밋)'} · 마지막 인수: {handoff.owner or '(미커밋)'}"
              f" · 책임자: {handoff.lead or '(미지정 — 진행 후 상의해 정함)'}")
        if handoff.thinking_entries:
            print(f"   고민 기록: {len(handoff.thinking_entries)}건 · 최근 {handoff.thinking_entries[-1]}")
        else:
            print("   고민 기록: 없음 ⚠️ — 이어받기 전에 판단 근거를 담당자에게 확인")
        if handoff.next_items:
            print("   다음 작업:")
            for item in handoff.next_items:
                print(f"     - {item}")
        if handoff.open_rows:
            print("   현황 미완료:")
            for area, mark, note in handoff.open_rows:
                print(f"     {mark} {area}" + (f" — {note}" if note else ""))
        if handoff.unchecked:
            print("   미체크 체크리스트:")
            for file_path, count in handoff.unchecked.items():
                print(f"     {count}개 — {file_path}")
        print()


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--root", default=os.environ.get("CLAUDE_PROJECT_DIR") or str(Path.cwd()))
    parser.add_argument("--brief", action="store_true")
    parser.add_argument("--all", action="store_true", help="active 외 상태도 포함")
    arguments = parser.parse_args()

    handoffs = find_handoffs(Path(arguments.root).resolve())
    if not arguments.all:
        handoffs = [handoff for handoff in handoffs if handoff.status == "active"]
    (print_brief if arguments.brief else print_full)(handoffs)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
