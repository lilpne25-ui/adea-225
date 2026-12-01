"""Create separate presentation and development archives from explicit product inputs."""
from pathlib import Path
import tempfile
import subprocess
import sys
import zipfile
from build_adea_os import ROOT, build

HTML="AdeA_OS_Foundation_0.1.html"
REPORTS="""AUDIT_FULL.md FILE_INVENTORY.csv DESIGN.md APPLE_DESIGN_REFERENCES.md MOTION_SYSTEM.md AGENT_CATALOG.md MSA_ARCHITECTURE.md SDK_ARCHITECTURE_CONCEPT.md ROADMAP_PRELIMINARY.md SKILLS_APPLICATION_REPORT.md FUNCTIONAL_REGRESSION.md VISUAL_QA.md ARTIFACT_COMPATIBILITY.md CHANGELOG.md PRESENTACION.md""".split()


def archive(name, entries):
    with zipfile.ZipFile(ROOT/name,"w") as z:
        for key, raw in sorted(entries.items()):
            info=zipfile.ZipInfo(key,(2026,11,30,0,0,0))
            info.create_system=3
            info.external_attr=0o100644<<16
            z.writestr(info,raw,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    with zipfile.ZipFile(ROOT/name) as z:
        if z.testzip():
            raise ValueError("ZIP integrity failure")
    return ROOT/name


def main():
    build()
    demo={p:(ROOT/p).read_bytes() for p in (HTML,"PRESENTACION.md")}
    archive("AdeA_OS_Foundation_0.1.zip",demo)
    files={p:(ROOT/p).read_bytes() for p in [*REPORTS,"scripts/build_adea_os.py","scripts/package_foundation.py"]}
    for sub in ["src","output/foundation","design-references"]:
        for path in (ROOT/sub).rglob("*"):
            if path.is_file() and "__pycache__" not in path.parts:
                files[path.relative_to(ROOT).as_posix()]=path.read_bytes()
    baseline=ROOT/"AdeA_Studio_V4.1.zip"
    if not baseline.is_file():
        baseline=ROOT/"history"/baseline.name
    files["history/"+baseline.name]=baseline.read_bytes()
    target=archive("AdeA_OS_Foundation_0.1_Desarrollo.zip",files)
    (ROOT/"AdeA_OS_Artifacts_Sintetico.html").write_bytes((ROOT/"src/components/artifact-fixture.html").read_bytes())
    with tempfile.TemporaryDirectory() as tmp,zipfile.ZipFile(target) as z:
        z.extractall(tmp)
        subprocess.run([sys.executable,"scripts/build_adea_os.py"],cwd=tmp,check=True)
        if (Path(tmp)/HTML).read_bytes()!=demo[HTML]:
            raise ValueError("Clean rebuild differs")
    print("Clean build identical. Presentation and development CRC verified.")


if __name__=="__main__":
    main()
