# Project Audit Example

Use this checklist before a major Astryx implementation.

| Area | Inspect | Evidence |
|---|---|---|
| Runtime | React, React DOM, framework | package manifest |
| Astryx | Core/theme/CLI versions | lockfile/package manager |
| Agent setup | AGENTS.md/CLAUDE.md/etc. | project instructions |
| CSS | entry point, import order, layers | CSS source/build |
| Theme | provider, package, mode | app root/config |
| Components | exports and prop contracts | CLI/docs/declarations |
| Quality | typecheck, lint, tests, build | command output |

## Output

Summarize:
- Detected stack and versions
- Existing Astryx setup
- Setup problems
- Recommended changes
- Commands to validate
- Risks or unknowns
