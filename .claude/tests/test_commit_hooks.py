"""커밋 훅 회귀 테스트 — 임시 저장소에서 훅을 실제 bash 로 돌려 차단 · 통과를 확인한다.

훅은 깨져도 조용히 통과하기 쉬워 죽은 줄 모른다. 훅을 고치면 여기에 차단 · 통과 예시를 함께 넣는다.
실행: python .claude/tests/test_commit_hooks.py
"""

import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HOOKS = ROOT / ".claude" / "hooks"
SETTINGS = json.loads((ROOT / ".claude" / "settings.json").read_text(encoding="utf-8"))
FAKE_TOKEN = "ntn_" + "a" * 30                     # 실행할 때 조립 — 이 파일이 비밀키 검사에 걸리지 않게
FAKE_NAME = "SECRET" + "NAME"


def find_bash():
    if sys.platform == "win32":                    # PATH 의 bash 는 WSL 일 수 있다
        for parent in Path(shutil.which("git")).parents:
            if (parent / "bin" / "bash.exe").is_file():
                return str(parent / "bin" / "bash.exe")
    return shutil.which("bash")


BASH = find_bash()


def git(folder, *arguments):
    subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", "-c", "core.autocrlf=false", "-C", str(folder), *arguments],
                   check=True, capture_output=True)


def run(hook, payload, project):
    done = subprocess.run([BASH, (HOOKS / hook).as_posix()], input=json.dumps(payload).encode(), capture_output=True, timeout=60,
                          env={**os.environ, "CLAUDE_PROJECT_DIR": Path(project).as_posix()})
    return done.returncode, done.stderr.decode("utf-8", "replace")


class CommitHooks(unittest.TestCase):
    def setUp(self):
        self.folder = Path(tempfile.mkdtemp(prefix="hook-test-")).resolve()
        self.addCleanup(shutil.rmtree, self.folder, True)
        git(self.folder, "init", "-q")
        (self.folder / ".claude/sync").mkdir(parents=True)
        (self.folder / ".claude/sync/anonymize-map.tsv").write_text(f"{FAKE_NAME}\t익명\n", encoding="utf-8")
        (self.folder / "scripts").mkdir()
        shutil.copy(ROOT / "scripts/verify.mjs", self.folder / "scripts/verify.mjs")
        (self.folder / ".gitignore").write_text(".claude/\n", encoding="utf-8")
        self.write("a.txt", "처음\n")
        git(self.folder, "add", "-A")
        git(self.folder, "commit", "-qm", "init")

    def write(self, name, text):
        (self.folder / name).write_text(text, encoding="utf-8", newline="\n")

    def expect(self, hook, cases, tool="Bash"):
        def one(case):
            command, code = case
            return command, code, run(hook, {"tool_name": tool, "tool_input": {"command": command}, "cwd": str(self.folder)}, self.folder)
        with ThreadPoolExecutor(6) as pool:
            for command, code, (actual, message) in pool.map(one, cases):
                with self.subTest(command=command):
                    self.assertEqual(actual, code, message)

    def test_tag(self):
        self.expect("check-commit-tag.sh", [
            ('git commit -m "[수정] 버그"', 0),
            ('git commit -m "버그"', 2),
            ('git commit -m ""', 2),
            ('git commit -am "버그"', 2),
            ('git add a\ngit commit -m "버그"', 2),
            ("git commit -F - <<'EOF'\n버그\nEOF", 2),
            ("git commit -F - <<'EOF'\n[수정] 버그\n\n본문 it's\nEOF", 0),
            ("git commit -q -F - <<'EOF' && git push\n버그\nEOF", 2),
            ("git commit -m \"$(cat <<'EOF'\n버그\nEOF\n)\"", 2),
            ("git commit -m \"$(cat <<'EOF'\n[수정] 버그\nEOF\n)\"", 0),
            ('git commit -m "[수정] 가" && git commit -m "나"', 2),
            ('git -C . commit -m "버그" 2>&1 | tail -1', 2),
            ('git commit -m "$MESSAGE"', 2),
            ("git commit --amend --no-edit", 0),
            ('echo "git commit -m 버그"', 0),
            ("cat > x <<'EOF'\ngit commit -m 버그\nEOF", 0),
            ("git log --grep commit", 0),
        ])

    def test_tag_powershell(self):
        self.expect("check-commit-tag.sh", [
            ("git commit -m @'\n버그\n'@", 2),
            ("git commit -m @'\n[수정] 버그\n'@", 0),
            ("git add a; if ($?) { git commit -m '버그' }", 2),
        ], tool="PowerShell")

    def test_secret_in_unstaged_file(self):
        """훅은 명령보다 먼저 돌아 스테이지가 비어 있다 — 같은 명령의 git add 까지 봐야 한다."""
        self.write("a.txt", f"처음\nkey {FAKE_TOKEN}\n")
        self.expect("check-secrets.sh", [
            ('git add a.txt && git commit -m "[수정] x"', 2),
            ('git add -A\ngit commit -m "[수정] x"', 2),
            ('git add . && git commit -m "[수정] x"', 2),
            ('git add $FILES && git commit -m "[수정] x"', 2),
            ('git -C "$P" add -A && git -C "$P" commit -m "[수정] x"', 2),
            ('git commit -am "[수정] x"', 2),
            ('git commit a.txt -m "[수정] x"', 2),
            ('git commit -m "[수정] 스테이지 없음"', 0),
            ("git status", 0),
        ])
        git(self.folder, "add", "a.txt")
        self.expect("check-secrets.sh", [('git commit -m "[수정] x"', 2)])

    def test_internal_name_in_new_file(self):
        self.write("new.txt", f"{FAKE_NAME} 이야기\n")
        self.expect("check-secrets.sh", [('git add new.txt && git commit -m "[콘텐츠] x"', 2), ('git add a.txt && git commit -m "[콘텐츠] x"', 0)])

    def test_large_clean_change_passes(self):
        """환경변수로 넘기던 때는 큰 변경에서 검사가 실행되지 않았다."""
        self.write("big.txt", "평범한 줄입니다\n" * 20000)
        self.expect("check-secrets.sh", [('git add big.txt && git commit -m "[콘텐츠] x"', 0)])
        self.write("big.txt", "평범한 줄입니다\n" * 20000 + FAKE_NAME + "\n")
        self.expect("check-secrets.sh", [('git add big.txt && git commit -m "[콘텐츠] x"', 2)])

    def stamp(self):
        """검증을 통과한 상태를 흉내 낸다 (verify.mjs 와 같은 해시)."""
        import hashlib
        listed = subprocess.run(["git", "-C", str(self.folder), "ls-files", "-co", "--exclude-standard", "-z"], capture_output=True).stdout.decode().split("\0")
        files = {n: hashlib.sha256((self.folder / n).read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:20] for n in listed if n}
        (self.folder / ".claude/.verify-stamp.json").write_text(json.dumps({"files": files}), encoding="utf-8")

    def test_verify_gate(self):
        commit = 'git add -A && git commit -m "[수정] x"'
        self.write("a.txt", "둘째\n")
        self.expect("check-commit-verify.sh", [(commit, 2), ("git status", 0), ("git push", 0)])      # 기록 없음
        self.stamp()
        self.expect("check-commit-verify.sh", [(commit, 0), ('git commit -am "[수정] x"', 0)])
        self.write("a.txt", "셋째\n")
        self.expect("check-commit-verify.sh", [(commit, 2)])                                          # 검증 뒤 수정
        self.stamp()
        self.write("new.txt", "새 파일\n")
        self.expect("check-commit-verify.sh", [(commit, 2)])                                          # 검증 뒤 새 파일

    def test_verify_gate_stale_stage(self):
        """스테이지한 뒤 고치고 검증하면, 검증한 것과 다른 옛 내용이 커밋된다."""
        self.write("a.txt", "옛 내용\n")
        git(self.folder, "add", "a.txt")
        self.write("a.txt", "새 내용\n")
        self.stamp()
        self.expect("check-commit-verify.sh", [('git commit -m "[수정] x"', 2), ('git add a.txt && git commit -m "[수정] x"', 0)])

    def test_mirror_reminder(self):
        shutil.copy(ROOT / ".claude/mirror-groups.json", self.folder / ".claude/mirror-groups.json")
        for name, code in (("resume.html", 2), ("src/data/facts.json", 2), ("README.md", 0)):
            with self.subTest(name=name):
                actual, message = run("check-mirror-sync.sh", {"tool_input": {"file_path": f"C:\\x\\{name}".replace("/", "\\")}}, self.folder)
                self.assertEqual(actual, code, message)


class Settings(unittest.TestCase):
    handlers = [(event, group.get("matcher", ""), hook) for event, groups in SETTINGS["hooks"].items() for group in groups for hook in group["hooks"]]

    def test_hooks_registered_with_timeout(self):
        names = set()
        for _, _, hook in self.handlers:
            names.add(re.search(r"hooks/([\w-]+\.sh)", hook["command"])[1])
            self.assertTrue(hook.get("timeout"), hook)
        self.assertEqual(names, {path.name for path in HOOKS.glob("*.sh")})

    def test_commit_guards_cover_powershell(self):
        for event, matcher, hook in self.handlers:
            if event == "PreToolUse":
                self.assertEqual(matcher, "Bash|PowerShell", hook)

    def test_mirror_files_exist(self):
        for group in json.loads((ROOT / ".claude/mirror-groups.json").read_text(encoding="utf-8"))["groups"]:
            for name in group["edit"] + group["also"]:
                self.assertTrue((ROOT / name).exists(), name)


if __name__ == "__main__":
    unittest.main()
