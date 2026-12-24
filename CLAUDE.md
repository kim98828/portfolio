# CLAUDE.md — Portfolio Project

## 응답 언어 (필수)
- **모든 응답은 한국어로 작성한다.** 표·요약·질문·보고 포함. 영어로 답하지 않는다.
- 코드·파일 경로·명령어·식별자(id, 함수명 등)만 원문 그대로 둔다.

## Project Overview
kim98828의 개인 포트폴리오 웹사이트. 순수 HTML/CSS/JS 기반 정적 사이트.
GitHub Pages로 배포.

## Tech Stack
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript (프레임워크 없음)
- **Backend**: Google Apps Script (메일 알림 + Google Sheets 로깅)
- **Hosting**: GitHub Pages
- **Fonts**: Inter (UI), Fira Code (코드 블록)

## File Structure
```
index.html      — 메인 HTML (싱글 페이지)
style.css       — 전체 스타일시트
script.js       — 앱 로직 (잠금화면, 파티클, 코드팝업, 백엔드 연동)
codeData.js     — 코드 팝업 데이터 (스킬별 코드 예제)
backend.gs      — Google Apps Script 백엔드
robots.txt      — 크롤러 차단
```

## Coding Standards

### HTML
- 시멘틱 태그 사용 (`section`, `nav`, `header`)
- `reveal` 클래스로 스크롤 애니메이션 적용
- `data-code` 속성으로 코드팝업 연결

### CSS
- CSS Variables로 테마 관리 (`--bg-primary`, `--text-primary` 등)
- 다크 테마 기본 (indigo-cyan 그라데이션)
- 모바일 반응형 (`768px` 브레이크포인트)

### JavaScript
- 순수 JS — 외부 라이브러리 없음
- `DOMContentLoaded` 안에서 모든 로직 실행
- Canvas 기반 파티클 애니메이션
- `no-cors` 모드로 Google Apps Script 통신

### 커밋 전 검증 (필수)
- `npm run verify` 를 통과해야 커밋된다 (빌드 · 화면 · 린트 · 수치 · 콘텐츠 · 도식 · 익명화 · 훅). 절차는 `/verify`
- 훅을 고치면 `.claude/tests/test_commit_hooks.py` 에 차단 · 통과 예시를 함께 넣는다

### Git Commit Convention
```
[기능]  새 기능 추가
[수정]  버그 수정
[문서]  문서 업데이트
[스타일] CSS/UI 변경
[리팩터] 구조 개선
[콘텐츠] 포트폴리오 내용 업데이트
```

## Sections (index.html)
1. **Hero** — 타이핑 효과 + 파티클 캔버스
2. **About** (01) — 자기소개 + 정보 카드
3. **Management** (02) — 업무 방식 도식 + 보고 · 인계 · 결과 도식 (`lead-*`)
4. **Skills** (03) — 담당 기술 영역 지도 + 기술 스택 + 코드 팝업
5. **Career** (04) — 경력 타임라인
6. **Projects** (05) — XROOM, DNABLE 프로젝트 카드
7. **Technical** (06) — 기술 선택 이유 + 카드 그래프(`card-graph.js`, 연결은 `blogLinks`) + 아홉 영역별 도식(`area-*`)과 문제·결정 카드 목록
8. **Contact** (07) — 메시지 폼 + 연락처

## Important Notes
- `backend.gs` 는 메일로 알린다(`MailApp`, 받는 주소는 스크립트 속성 `NOTIFY_EMAIL`). 배포 방법은 `docs/apps-script-deploy.md`
- `EXPECTED` SHA-256 해시는 연락처 기반 잠금 — 변경 시 주의
- 이미지는 외부 CDN URL 사용 (로컬 파일 아님)
- `codeData.js`의 코드 예제는 HTML 이스케이프 필요 (`&amp;`, `&lt;` 등)
