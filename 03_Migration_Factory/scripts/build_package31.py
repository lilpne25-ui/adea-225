"""Build the migration-only package with fixed metadata and an explicit allowlist."""
import hashlib
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = "adea-java-python-migration-v3.1.zip"
DATE = "2026-11-29"
FILES = """SKILL.md AGENTS.md CLAUDE.md agents/adea-legacy-analyst.md agents/adea-python-implementer.md agents/adea-parity-reviewer.md
references/arquitectura.md references/contexto.md references/controles.md references/ejecucion.md references/flujo.md references/fuentes.md references/migracion.md references/primer-dia.md references/pruebas.md
templates/adr.md templates/checkpoint.md templates/estado.json templates/evidencia-pruebas.csv templates/lote.md templates/preguntas.md templates/riesgos.md templates/trazabilidad.csv
scripts/check_state.py scripts/form_map.py scripts/inventory.py evals/casos.md""".split()
README = """# Instalación de proyecto · AdeA Migration Factory 3.1

Verifica el SHA-256 por una fuente de confianza. Revisa el manifiesto y todos los nombres antes de extraer. Rechaza rutas absolutas, enlaces, duplicados, componentes .. y destinos fuera del proyecto. Conserva la estructura completa en .claude/skills/adea-java-python-migration/. No uses extracción directa sobre un repo con conflictos. Los archivos AGENTS.md y CLAUDE.md son referencias dentro de la skill y no sustituyen configuraciones del proyecto.
Solo con autorización adicional, copia las definiciones elegidas desde agents/ a .claude/agents/. Comprueba conflictos antes de escribir. Abre Claude Code en el proyecto, comprueba la skill en el menú / y los agentes con /agents. Usa /permissions. Si faltan, comprueba alcance y reinicia la sesión. No modifiques código de negocio, permisos ni configuraciones de cuenta.
Para comprobar el paquete usa python scripts/selftest.py desde la carpeta de la skill (requiere Git). Revisa references/primer-dia.md para el primer encargo. Cargar una skill en Claude.ai configura esa superficie; la instalación local requiere los archivos de proyecto.
"""


def payload():
    items = {name: (ROOT / name).read_bytes() for name in FILES}
    for key, raw in list(items.items()):
        if key.endswith(".md"):
            cleaned = raw.decode("utf-8-sig").replace("evillafanaa", "responsable funcional del registro autorizado").replace("lvaldesr", "responsable de ingeniería del lote")
            items[key] = cleaned.encode()
    items["references/contexto.md"] = ("# Contexto de distribución\n\nJava 8 Swing es el origen. Java 21 fue un objetivo anterior. Python Desktop es el objetivo informado, pendiente de evidencia formal del visto bueno y validación del estándar. Hay 57 ventanas reportadas frente a 54 detectadas inicialmente. Concilia el inventario con el responsable. Consulta únicamente el contexto autorizado del lote. Sin checkpoint, inicia G0 en planificación.\n").encode()
    tests = (ROOT/"scripts/selftest.py").read_text("utf-8-sig")
    tests = tests.split("class EngineeringEventTests")[0].split("if __name__")[0].rstrip()
    tests = "\n".join(line for line in tests.splitlines() if not line.startswith("from engineering_events import"))
    items["scripts/selftest.py"] = (tests + "\nif __name__ == '__main__': unittest.main()\n").encode()
    items.update({"README.md": README.encode(), "VERSION": b"3.1\n"})
    manifest = {k: hashlib.sha256(v).hexdigest() for k,v in sorted(items.items())}
    items["manifest.json"] = json.dumps({"version":"3.1","built":DATE,"sha256":manifest},indent=2).encode()
    return items


def build():
    path = ROOT/PACKAGE
    with zipfile.ZipFile(path, "w") as archive:
        for name,content in sorted(payload().items()):
            info = zipfile.ZipInfo(name, (2026,11,29,0,0,0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info,content)
    return path


if __name__ == "__main__":
    print(build())
