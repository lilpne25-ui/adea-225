# Repository Guidelines

## Project Structure & Module Organization

This repository packages the AdeA Java Swing-to-Python migration skill; it does not contain the legacy application or a migrated runtime.

- `SKILL.md`: skill metadata, routing, migration gates, and operating limits.
- `references/`: architecture, controls, migration procedures, testing, and source references.
- `scripts/`: standalone Python utilities and `selftest.py`.
- `templates/`: reusable state JSON, Markdown records, and CSV evidence matrices.
- `agents/`: optional Claude Code agent definitions; installation does not activate them.
- `evals/casos.md`: behavioral acceptance scenarios. `VALIDACION.md` records validation scope and limitations.

## Build, Test, and Development Commands

Use Python 3.10+ from the repository root. Utilities use the standard library; inventory and its test require Git. No build step or dependency installation is needed.

- `python scripts/selftest.py`: run automated tests with synthetic fixtures and a temporary Git repository.
- `python scripts/check_state.py templates/estado.json`: check state consistency; this does not validate evidence or approve gates.
- `python scripts/inventory.py --repo APPROVED_REPO --out inventory.json`: inventory tracked filenames at an authorized Git repository root without opening source contents.
- `python scripts/form_map.py --form Demo.form --out widgets.json --confirm-sanitized`: extract widget metadata from a human-reviewed, sanitized form.

Output paths for inventory and form mapping must be new, approved local files.

## Coding Style & Naming Conventions

Use four-space Python indentation, `snake_case` functions, and uppercase constants. Preserve CLI argument names and JSON schemas. No formatter or linter is configured. Keep documentation concise and consistent with the existing Spanish terminology, relative Markdown links, `G0`–`G5` gates, and `MIG-001` batch identifiers.

## Testing Guidelines

Tests use `unittest`, with `test_*` methods in `scripts/selftest.py`. Add synthetic regression cases when changing utility behavior, especially gate ordering, confidential-value exclusion, and XML rejection. No coverage threshold is configured. Run behavioral scenarios separately in an authorized Claude environment; record actual outcomes and never infer QA/UAT approval from local tests.

## Commit & Pull Request Guidelines

This distribution has no Git metadata, so commit conventions cannot be verified. Use concise imperative subjects, such as `Fix gate validation`. PRs should describe scope, affected files, commands and results, and applicable ticket references. Update related documentation and validation records when behavior changes.

## Security & Agent Instructions

Follow `SKILL.md` for migration work. Preserve authorization gates and human approvals. Use synthetic data; exclude credentials, production data, and confidential legacy files. Keep outputs local and activate optional agents only with applicable authorization.
