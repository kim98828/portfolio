---
description: 보류·진행 중인 작업을 저장소 인계(HANDOFF) 문서와 sync backlog 에서 모아 보여주고, 고른 작업을 이어서 진행. "할 일 뭐 있지", "보류된 거", "이어서 할 거", "todo" 요청 시 사용
argument-hint: "[--all | 작업 이름 일부]"
---

# /todo — 보류된 작업 찾아서 이어가기

## 절차

1. **최신화** — `git fetch -q && git log --oneline HEAD..origin/main`. 새 커밋이 있으면 알리고, 트리가 깨끗하면 `git pull --rebase` (미커밋 변경이 있으면 사용자 확인)
2. **스캔**
   ```bash
   python "${CLAUDE_SKILL_DIR}/scan_handoffs.py" $ARGUMENTS
   bash .claude/sync/coverage-report.sh     # sync backlog 의 deferred(카드 후보) 목록
   ```
   - 기본: `status: active` 만 · `--all`: paused · done 포함
3. **보고** — 표 두 묶음, 한국어로:
   - **인계 작업**: 작업별 한 줄 요약 + 바로 할 수 있는 첫 항목. ⏳ 는 대개 선행 조건 — "선행 조건 완료됐나요?" 먼저 묻기
   - **카드 후보(backlog deferred)**: 상위 5개만, 영역별로
4. **선택** — 고른 인계 문서를 **처음부터** 읽는다 (특히 `## 고민 기록` — 이미 실패한 길). 문서의 시작 절차대로 진행. 카드 후보를 고르면 `/sync-dev` 의 서사화·익명화·승인 절차로
5. **단계마다** — 몰아서 하지 않는다. 고민 기록 · 현황 · 다음 작업 · `updated` 를 그 단계 코드와 같은 커밋에 (`/handoff` 규칙). 끝나면 `status: done`

## 주의
- 문서가 정본, 메모리는 아님 — 메모리 기록과 문서가 다르면 문서(와 코드)를 믿고 차이를 보고
- 스캔 범위: `docs/` · `.claude/` · `scripts/` · `src/` (깊이 5, `dist`·`capabilities` 제외)
