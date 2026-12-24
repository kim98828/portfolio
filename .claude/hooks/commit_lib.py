"""커밋 명령 해석 — 커밋 훅(태그 · 비밀키 · 검증 도장)이 함께 쓴다. 표준 라이브러리만.

훅마다 따로 해석하다 구멍이 났다(2026-12-25): `git commit -F -` 와 줄바꿈 뒤 커밋은 태그 검사를 지나쳤고,
`git add … && git commit` 은 훅이 돌 때 스테이지가 비어 있어 비밀키 검사가 빈 내용을 봤다.

사용:  python commit_lib.py messages|files|added   (훅 입력 JSON 은 환경변수 CLAUDE_HOOK_INPUT)
  messages  커밋마다 `MSG<TAB><첫 줄>` (메시지를 알 수 없으면 `UNKNOWN<TAB>`)
  files     이 명령이 이 프로젝트에 커밋할 파일, 한 줄에 하나.
            스테이지한 뒤 다시 고쳐서 커밋될 내용이 작업 폴더와 다른 파일은 `STALE<TAB>` 를 앞에 붙인다
  added     그 파일들의 추가된 줄 (HEAD 대비, 새 파일은 전체)
커밋이 없으면 출력도 없다.
"""

import json
import os
import re
import shlex
import subprocess
import sys

HEREDOC = re.compile(r"(?<!<)<<-?[ \t]*(['\"]?)(\w+)\1([^\n]*)\n(.*?)(?:^[ \t]*\2[ \t]*(?=\n|\)|$)|\Z)", re.S | re.M)
HERE_STRING = re.compile(r"@(['\"])[ \t]*\n(.*?)\n\1@", re.S)
SEPARATOR = re.compile(r"^[;&|()\n]+$")
PREFIX = {"then", "do", "else", "if", "while", "until", "!", "{", "time", "env", "command"}
TAKES_VALUE = {"-m", "-F", "-C", "-c", "--message", "--file", "--author", "--date", "--trailer", "-t", "--template", "--fixup"}


def drive_path(path):
    match = re.match(r"^/([a-zA-Z])(/.*|$)", path)
    return f"{match[1].upper()}:{match[2] or '/'}" if match and os.name == "nt" else path


def split_commands(command, tool="Bash"):
    """명령을 토큰 목록들로 나누고, heredoc · here-string 본문은 자리표시로 빼 둔다."""
    texts = []

    def keep(body):
        texts.append(body)
        return f" __TEXT{len(texts) - 1}__ "

    command = command.replace("\r\n", "\n")
    if tool == "PowerShell":
        command = HERE_STRING.sub(lambda m: keep(m[2]), command).replace("`\n", " ").replace("\\", "/")
    else:
        command = HEREDOC.sub(lambda m: keep(m[4]) + m[3] + "\n", command).replace("\\\n", " ")
    command = re.sub(r"(?m)^[ \t]*#.*$", "", command)
    lexer = shlex.shlex(command, posix=True, punctuation_chars=";&|()\n")
    lexer.whitespace, lexer.whitespace_split, lexer.commenters = " \t\r", True, ""
    commands, current = [], []
    for token in lexer:
        if SEPARATOR.match(token):
            commands.append(current)
            current = []
        else:
            current.append(token)
    commands.append(current)
    return [c for c in commands if c], texts


def git_call(tokens, cwd):
    """`git … <하위명령> <인자>` 면 (작업 폴더, 하위명령, 인자), 아니면 None."""
    tokens = list(tokens)
    while tokens and (tokens[0] in PREFIX or re.match(r"^[A-Za-z_]\w*=", tokens[0])):
        tokens.pop(0)
    if not tokens or not re.search(r"(^|/)git(\.exe)?$", tokens[0]):
        return None
    index = 1
    while index < len(tokens) and tokens[index].startswith("-"):
        if tokens[index] == "-C" and index + 1 < len(tokens) and "$" not in tokens[index + 1]:
            cwd = os.path.join(cwd, drive_path(tokens[index + 1]))
        index += 2 if tokens[index] in ("-C", "-c") else 1
    return (cwd, tokens[index], tokens[index + 1:]) if index < len(tokens) else None


def message_of(arguments, texts, cwd):
    """커밋 메시지. 편집기 · amend 처럼 볼 메시지가 없으면 None, 알아낼 수 없으면 '?'."""
    def expand(value):
        marks = re.findall(r"__TEXT(\d+)__", value)
        if marks:
            return texts[int(marks[0])]
        return "?" if value.startswith("$") else value

    for index, token in enumerate(arguments):
        following = arguments[index + 1] if index + 1 < len(arguments) else ""
        if token in ("-F", "--file") or token.startswith("--file="):
            path = token[7:] if token.startswith("--file=") else following
            if path == "-":
                body = [a for a in arguments if re.match(r"^__TEXT\d+__$", a)]
                return expand(body[0]) if body else "?"
            try:
                with open(os.path.join(cwd, drive_path(path)), encoding="utf-8-sig") as file:
                    return file.read()
            except OSError:
                return "?"
        if token == "--message" or re.match(r"^-[a-zA-Z]*m$", token):
            return expand(following)
        if token.startswith("--message="):
            return expand(token[10:])
        if re.match(r"^-m.", token):
            return expand(token[2:])
    return None


def git(cwd, *arguments):
    done = subprocess.run(["git", "-c", "core.quotepath=false", "-C", cwd, *arguments], capture_output=True, timeout=20)
    return done.stdout.decode("utf-8", "replace") if done.returncode == 0 else ""


def names(cwd, *arguments):
    return {line for line in git(cwd, *arguments, "-z").split("\0") if line}


def dirty(cwd, *paths):
    """HEAD 와 다른 파일 + 새 파일 (저장소 루트 기준 경로)."""
    extra = ["--", *paths] if paths else []
    top = git(cwd, "rev-parse", "--show-toplevel").strip() or cwd
    changed = names(cwd, "diff", "HEAD", "--name-only", *extra) if not extra else set(
        filter(None, git(cwd, "diff", "HEAD", "--name-only", "-z", *extra).split("\0")))
    fresh = git(cwd, "ls-files", "-o", "--exclude-standard", "--full-name", "-z", *(extra or [":/"])).split("\0")
    return top, changed | {name for name in fresh if name}


def plain_arguments(arguments):
    result, skip = [], False
    for token in arguments:
        if skip:
            skip = False
        elif token in TAKES_VALUE or re.match(r"^-[a-zA-Z]*m$", token):
            skip = True
        elif not token.startswith("-") and not re.match(r"^(__TEXT\d+__|\d?[<>].*|/dev/null)$", token):
            result.append(token)
    return result


STALE = set()


def analyse(hook):
    """[(저장소 폴더, 메시지)], {저장소 루트: 커밋할 파일}"""
    command = (hook.get("tool_input") or {}).get("command") or ""
    cwd = drive_path(hook.get("cwd") or os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd())
    commits, files, added = [], {}, {}
    try:
        commands, texts = split_commands(command, hook.get("tool_name") or "Bash")
    except ValueError:                                    # 따옴표를 해석하지 못함 → 커밋처럼 보이면 전체를 검사 대상으로
        if re.search(r"(?m)(^|[;&|]\s*)git\b[^\n]*\bcommit\b", command):
            top, changed = dirty(cwd)
            return [(cwd, "?")], {top: changed}
        return [], {}
    for tokens in commands:
        if tokens[0] in ("cd", "Set-Location", "pushd") and len(tokens) > 1 and "$" not in tokens[1]:
            cwd = os.path.join(cwd, drive_path(tokens[1]))
            continue
        call = git_call(tokens, cwd)
        if not call or call[1] not in ("add", "commit"):
            continue
        where, action, arguments = call
        paths = plain_arguments(arguments)
        unclear = any("$" in path or "`" in path for path in paths)       # 변수 → 무엇인지 모르니 전체
        everything = unclear or any(a in ("-A", "--all", "-u", "--update") for a in arguments if action == "add")
        if action == "add":
            top, changed = dirty(where, *([] if everything else paths))
            added.setdefault(top, set()).update(changed)
            continue
        commits.append((where, message_of(arguments, texts, where)))
        top = git(where, "rev-parse", "--show-toplevel").strip() or where
        target = files.setdefault(top, set())
        fresh = set(added.get(top, set()))
        if unclear or any(re.match(r"^-[a-zA-Z]*a[a-zA-Z]*$", a) or a == "--all" for a in arguments):
            fresh |= names(where, "diff", "HEAD", "--name-only")
        elif paths:
            fresh |= dirty(where, *paths)[1]
        staged = names(where, "diff", "--cached", "--name-only")
        target |= staged | fresh
        STALE.update((top, name) for name in (staged & names(where, "diff", "--name-only")) - fresh)
    return commits, files


def added_lines(top, relatives):
    tracked = {name for name in git(top, "ls-files", "-z").split("\0")} & set(relatives)
    head = names(top, "ls-tree", "-r", "--name-only", "HEAD") & set(relatives)
    out = []
    if head:
        diff = git(top, "diff", "HEAD", "--no-color", "--", *sorted(head)) + git(top, "diff", "--cached", "--no-color", "--", *sorted(head))
        out += [line[1:] for line in diff.splitlines() if line.startswith("+") and not line.startswith("+++")]
    for name in sorted(set(relatives) - head):
        try:
            with open(os.path.join(top, name), "rb") as file:
                data = file.read()
        except OSError:
            continue
        if b"\0" not in data[:8000]:
            out += data.decode("utf-8", "replace").splitlines()
    return out if (tracked or out) else []


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", newline="\n")
    found, targets = analyse(json.loads(os.environ.get("CLAUDE_HOOK_INPUT") or "{}"))
    if sys.argv[1] == "messages":
        for _, text in found:
            if text is not None:
                first = text.strip().splitlines()[0].strip() if text.strip() else ""
                print("UNKNOWN\t" if text == "?" else f"MSG\t{first}")
    elif found:
        project = git(os.environ.get("CLAUDE_PROJECT_DIR") or ".", "rev-parse", "--show-toplevel").strip()
        for root, relatives in targets.items():
            if sys.argv[1] == "added":
                print("\n".join(added_lines(root, relatives)))
            elif root == project and relatives:
                print("\n".join(("STALE\t" if (root, name) in STALE else "") + name for name in sorted(relatives)))
