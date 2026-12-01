"""Exercise the installation procedure only in a new temporary synthetic repository."""
import hashlib
import io
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path
from build_package31 import ROOT, PACKAGE, payload


def install_fixture(raw, repo, agents):
    expected = payload()
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        names = archive.namelist()
        if sorted(names) != sorted(expected):
            raise ValueError("Unexpected, duplicated or missing member")
        manifest = json.loads(archive.read("manifest.json"))
        plan = {}
        for name in names:
            buf = archive.read(name)
            if buf != expected[name] or (name != "manifest.json" and hashlib.sha256(buf).hexdigest() != manifest["sha256"][name]):
                raise ValueError("Unexpected content")
            plan[repo/".claude/skills/adea-java-python-migration"/name] = buf
        for agent in agents:
            name = "agents/" + agent + ".md"
            if name not in expected:
                raise ValueError("Agent outside allowlist")
            plan[repo/".claude"/name] = expected[name]
        for path in plan:
            if path.exists() or not path.resolve().is_relative_to(repo.resolve()):
                raise FileExistsError("Conflict in synthetic fixture")
        for path, buf in plan.items():
            path.parent.mkdir(parents=True,exist_ok=True)
            with path.open("xb") as output:
                output.write(buf)


def main():
    raw = (ROOT/PACKAGE).read_bytes()
    with tempfile.TemporaryDirectory() as temp:
        repo = Path(temp)
        install_fixture(raw,repo,["adea-legacy-analyst"])
        try:
            install_fixture(raw,repo,[])
        except FileExistsError:
            pass
        else:
            raise AssertionError("Existing file not preserved")
        bad = io.BytesIO()
        with zipfile.ZipFile(bad,"w") as archive:
            archive.writestr("../outside","synthetic")
        try:
            install_fixture(bad.getvalue(),repo,[])
        except ValueError:
            pass
        else:
            raise AssertionError("Unsafe member accepted")
        assert len(list((repo/".claude/agents").glob("*.md"))) == 1
        subprocess.run([sys.executable,"scripts/selftest.py"],cwd=repo/".claude/skills/adea-java-python-migration",check=True)
    print("Fixture verified: allowlist, hashes, selected agent, conflict and invalid member.")


if __name__ == "__main__":
    main()
