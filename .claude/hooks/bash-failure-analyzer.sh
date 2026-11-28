#!/bin/bash
# PostToolUseFailure hook: Bash 실패 시 에러 텍스트를 알려진 패턴과 대조해 수정법을 주입한다.
# stdin: JSON { tool_name, tool_input: { command }, error: "...", is_interrupt, ... }
#   2026-11-28 수정: 기존 코드가 존재하지 않는 `tool_output.stderr` 를 읽어 항상 빈 문자열 →
#   패턴 매칭이 한 번도 안 됐음. 공식 입력은 최상위 `error` 문자열.
#   eval 기반 파싱(명령/에러 문자열을 셸에 재주입)도 제거하고 매칭을 Python 으로 일원화.
#   출력은 hookSpecificOutput.additionalContext(JSON) — plain stdout 은 Claude 컨텍스트에 안 들어간다.

# Windows Store python3 stub 회피
python3 -c '' >/dev/null 2>&1 || python3() { command python "$@"; }

INPUT=$(cat)

CLAUDE_HOOK_INPUT="$INPUT" UNMATCHED_LOG="$CLAUDE_PROJECT_DIR/.claude/harness-unmatched.log" \
PYTHONIOENCODING=utf-8 python3 <<'PYEOF' 2>/dev/null
import os, sys, json, re, datetime
sys.stdout.reconfigure(encoding="utf-8")

try:
    d = json.loads(os.environ.get("CLAUDE_HOOK_INPUT", "{}"))
except Exception:
    raise SystemExit

if d.get("tool_name", "Bash") != "Bash" or d.get("is_interrupt"):
    raise SystemExit  # 다른 도구 · 사용자 중단은 실패 패턴이 아님

command = (d.get("tool_input") or {}).get("command", "") or ""
error = d.get("error") or ""
to = d.get("tool_output") or {}          # 구버전 호환
if not error and isinstance(to, dict):
    error = (to.get("stderr") or "") + " " + (to.get("stdout") or "")

if not command and not error.strip():
    raise SystemExit

lines, matched = [], False

def hit(title, *fix):
    global matched
    matched = True
    lines.append(f"[Harness] 실패 패턴: {title}")
    lines.extend(fix)

# 1. Windows 명령을 bash 에서 실행
m = re.search(r"\b(dir|type|findstr|del|rmdir|cls|copy|move|nul)\b: command not found", error) \
    or re.search(r"command not found: (dir|type|findstr|del|rmdir|cls|copy|move|nul)\b", error)
if m:
    hit(f"Windows 명령 '{m.group(1)}' 을 bash 에서 실행",
        "수정: 셸은 bash 입니다. Unix 명령을 쓰세요.",
        "  dir→ls | type→cat | findstr→grep | del→rm | rmdir→rm -rf | copy→cp | move→mv | nul→/dev/null")

# 2. git push 거부
if re.search(r"\[rejected\]|non-fast-forward|fetch first", error):
    hit("git push 거부 (원격이 앞서 있음)",
        "수정: git pull --rebase origin main 후 다시 push. 강제 push(--force)는 사용자 확인 후에만.")

# 3. 경로 불일치
if re.search(r"pathspec .* did not match|No such file or directory", error):
    hit("경로 불일치",
        "수정: 작업 디렉토리 확인(pwd). git 은 git -C <dir> 로 경로 고정. 한글 파일명은 따옴표로 감쌀 것.")

# 4. cp949 / 인코딩
if re.search(r"cp949|UnicodeEncodeError|UnicodeDecodeError", error):
    hit("인코딩 에러 (Windows cp949)",
        "수정: Python 에 sys.stdout.reconfigure(encoding='utf-8') 추가, 또는 PYTHONIOENCODING=utf-8.")

# 5. nothing to commit
if "nothing to commit" in error:
    hit("커밋할 변경 없음", "수정: git status 로 확인. 스테이징 누락이면 git add <file> 먼저.")

# 6. GitHub 인증
if re.search(r"gh auth|[Aa]uthentication failed|[Nn]ot logged|HTTP 401|HTTP 403", error):
    hit("GitHub 인증/권한 문제",
        "수정: gh auth status 확인. 로그인 필요 시 사용자에게 '! gh auth login' 안내.")

# 7. 하네스 훅 차단 (커밋 태그 / 비밀키 / 익명화)
# 훅의 실제 차단 헤더로만 매칭 — "태그 ... 차단" 같은 일반 문구(테스트 출력 등) 오탐 방지
if "[Harness — 차단] 커밋 메시지" in error:
    hit("커밋 태그 훅 차단", "수정: 메시지를 '[한국어태그] 설명' 형식으로 다시 작성 ([기능][수정][문서][스타일][리팩터][콘텐츠][구조][긴급]).")
if "[Harness — 차단] 스테이징된" in error or "[check-anon — 차단]" in error:
    hit("비밀키/금칙어 훅 차단",
        "수정: 스테이징에서 해당 파일·줄 제거. 실제 내부 명칭이면 anonymize.sh 로 치환 후 check-anon.sh 재검사.")

# 8. grep -i + 한글 abort (git-bash)
if re.search(r"grep\s+-[a-zA-Z]*i", command) and re.search(r"Aborted|SIGABRT|core dumped", error):
    hit("git-bash grep -i 한글 abort", "수정: -i 빼기, 또는 Python/Grep 도구로 매칭.")

# 9. heredoc + 파이프 stdin 충돌
if re.search(r"<<\s*'?\w+'?", command) and "|" in command and re.search(r"EOF|unexpected end of file|JSONDecodeError", error):
    hit("heredoc + 파이프 stdin 충돌 의심", "수정: heredoc 과 파이프를 같은 명령에서 섞지 말고 데이터는 환경변수/임시파일로 전달.")

if not matched and len(error.strip()) > 50:
    head = "\n".join(error.strip().splitlines()[:3])
    lines += ["[Harness] 미확인 Bash 실패 — 새 anti-pattern 후보?",
              f"  명령: {command[:200]}", f"  에러: {head}",
              "  → 반복 발생 시 workflow.md 에 feedback 축적을 제안하세요."]
    try:
        with open(os.environ["UNMATCHED_LOG"], "a", encoding="utf-8") as f:
            f.write(f"[{datetime.datetime.now():%F %T}] cmd={command.splitlines()[0][:120] if command else ''}\n"
                    f"    err={error.strip().splitlines()[0][:160]}\n")
    except Exception:
        pass

if lines:
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PostToolUseFailure",
                                             "additionalContext": "\n".join(lines)}}, ensure_ascii=False))
PYEOF

exit 0
