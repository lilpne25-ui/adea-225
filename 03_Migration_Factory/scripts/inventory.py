"""Inventario local de nombres Git; no abre archivos de código/configuración."""
import argparse
import json
import subprocess
from pathlib import Path, PurePosixPath


def inventory(repo):
    repo = Path(repo).resolve(strict=True)
    if not repo.is_dir():
        raise ValueError('El repositorio debe ser un directorio')
    def git(*args):
        return subprocess.run(['git', '-C', str(repo), *args], check=True,
                              stdout=subprocess.PIPE, stderr=subprocess.PIPE).stdout
    root = Path(git('rev-parse', '--show-toplevel').decode().strip()).resolve()
    if root != repo:
        raise ValueError('Indicar la raíz del repositorio autorizado')
    raw = git('ls-files', '-z', '--cached')
    paths = sorted(set(x.decode('utf-8', errors='replace') for x in raw.split(b'\0') if x))
    allowed = {'.java': 'java', '.form': 'forms', '.jasper': 'jasper', '.jrxml': 'jrxml', '.jar': 'jar'}
    groups = {v: [] for v in allowed.values()}
    for name in paths:
        part = PurePosixPath(name)
        if part.suffix.lower() in allowed:
            groups[allowed[part.suffix.lower()]].append(name)
    java_stems = {str(PurePosixPath(s).with_suffix('')) for s in groups['java']}
    unpaired = [s for s in groups['forms'] if str(PurePosixPath(s).with_suffix('')) not in java_stems]
    return {'baseline': git('rev-parse', 'HEAD').decode().strip(),
            'scope': 'tracked filenames only; no contents; no untracked files',
            'counts': {k: len(v) for k, v in groups.items()}, 'paths': groups,
            'forms_without_same_path_java': unpaired,
            'warnings': ['Counts are files, not classes or windows. Dynamic UI needs manual reconciliation.',
                         'Paths may be confidential; keep output in an approved local location.']}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--repo', required=True)
    ap.add_argument('--out', required=True, help='Nueva ruta de salida local autorizada; no sobrescribe')
    args = ap.parse_args()
    result = inventory(args.repo)
    with open(args.out, 'x', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print('Inventario creado. Conteos:', result['counts'])

if __name__ == '__main__':
    main()
