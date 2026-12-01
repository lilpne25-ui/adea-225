"""Assemble Foundation from source components and the immutable migration package."""
import base64
import hashlib
import json
from pathlib import Path
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
JS = ["components/common.js","components/prompt-engine.js","components/gate-simulator.js",
      "components/studio-navigation.js","components/migration-workflow.js","components/drafts.js",
      "motion/system.js","components/platform.js"]


def source(name):
    return (SRC / name).read_text("utf-8-sig")


def inline_json(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def encode(raw):
    return base64.b64encode(raw).decode("ascii")


def build():
    meta = json.loads(source("content/migration.json"))
    package = SRC / "assets" / meta["package"]
    raw = package.read_bytes()
    if hashlib.sha256(raw).hexdigest() != meta["hash"]:
        raise ValueError("Migration archive checksum differs")
    with zipfile.ZipFile(package) as archive:
        if archive.testzip() or sorted(archive.namelist()) != meta["files"]:
            raise ValueError("Migration archive inventory differs")
        sums = json.loads(archive.read("manifest.json"))["sha256"]
        for name, digest in sums.items():
            if hashlib.sha256(archive.read(name)).hexdigest() != digest:
                raise ValueError("Resource integrity: " + name)
        reading = json.loads(source("content/reading.json"))
        reading.update({name:archive.read(name).decode("utf-8-sig") for name in sums})
        agents = []
        for name in sorted(n for n in sums if n.startswith("agents/")):
            _, header, body = archive.read(name).decode("utf-8-sig").split("---", 2)
            fields = dict(line.split(": ", 1) for line in header.strip().splitlines())
            agents.append(dict(fields, rules=body.strip()))
        meta["agents"] = agents
    css = "\n".join(source(name) for name in ["styles/studio.css","styles/foundation.css","motion/system.css"])
    for font in ["inter","jetbrainsmono"]:
        css = css.replace("@@"+font+"@@",encode((SRC/"assets"/(font+".font")).read_bytes()))
    art = source("assets/assembly.svg")
    content = json.loads(source("content/studio.json"))
    values = {"LOGO":"data:image/png;base64,"+encode((SRC/"assets/adea.png").read_bytes()),
              "CSS":css, "FOUNDATION":source("components/platform.html").replace("@@ASSEMBLY@@",art),
              "STUDIO":source("components/studio.html"),"DIALOGS":source("components/dialogs.html"),
              "DATA":inline_json(content),"MANIFEST":inline_json(meta),"ZIP":encode(raw),
              "OSDATA":inline_json(json.loads(source("content/foundation.json"))),
              "READING":inline_json(reading),
              "JS":"\n".join(source(n) for n in JS),
              "LICENSE":"\n".join(source("assets/"+n+"-OFL.txt") for n in ["inter","jetbrainsmono"]).replace("--","—")}
    html = re.sub(r"@@([A-Z]+)@@",lambda match:values[match[1]],source("components/shell.html"))
    (ROOT/"AdeA_OS_Foundation_0.1.html").write_bytes(html.encode())
    return html


if __name__ == "__main__":
    build()
