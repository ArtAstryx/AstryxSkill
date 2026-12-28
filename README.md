<p align="center">
  <strong>Astryx Expert Skill</strong><br>
  Your AI-powered expert guide to the Astryx React Design System.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=black" alt="React 19+">
  <img src="https://img.shields.io/badge/AI-Skill-8A2BE2" alt="AI Skill">
  <img src="https://img.shields.io/badge/TypeScript-Supported-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/StyleX-Supported-blue" alt="StyleX">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="assets/readme-banner.png" alt="Astryx Expert Skill — visual overview" width="100%">
</p>

Astryx Expert is a comprehensive agent skill for building, customizing, debugging, and maintaining React applications with **Astryx**. It gives AI coding agents a repeatable workflow for discovering the real APIs in the installed version, composing native components, working with themes, and validating finished interfaces.

> This is an independent community skill, not an official Astryx product. The installed Astryx release, its CLI, and version-matched documentation are the source of truth.

## What's included

- `SKILL.md` — main instructions and task routing for AI agents
- `knowledge/` — in-depth technical reference
- `skills/` — focused specialist skills
- `workflows/` — step-by-step implementation playbooks
- `examples/` — prompt examples and review checklists
- `templates/` — reusable planning and bug-report templates
- `scripts/` — small local inspection and consistency helpers

## Capabilities

| Area | Coverage |
|---|---|
| Component engineering | Discover components, verify APIs, compose accessible interfaces |
| Page building | Dashboards, settings, forms, data tables, detail pages |
| Theming | Theme selection, tokens, dark mode, brand customization |
| Styling | Native props, CSS, Tailwind, documented StyleX integration |
| React + TypeScript | Modern component patterns and typed application code |
| CLI workflows | Search, component docs, templates, diagnostics |
| Accessibility | Semantics, keyboard support, focus, forms, reduced motion |
| Debugging | Imports, package versions, styles, providers, build errors |
| Migration | Version checks, breaking changes, safe upgrades |
| Quality | Typecheck, tests, production build, visual review |

## Repository layout

```text
AstryxSkill/
├── SKILL.md
├── README.md
├── knowledge/
│   ├── INDEX.md
│   ├── architecture.md
│   ├── installation.md
│   ├── cli-reference.md
│   ├── components.md
│   ├── layout-and-composition.md
│   ├── theming.md
│   ├── styling.md
│   ├── react-typescript.md
│   ├── accessibility.md
│   ├── responsive-design.md
│   ├── patterns.md
│   ├── data-and-state.md
│   ├── performance.md
│   ├── debugging.md
│   ├── migration.md
│   ├── testing.md
│   ├── security.md
│   └── glossary.md
├── skills/
│   ├── component-engineering.md
│   ├── theme-engineering.md
│   ├── page-engineering.md
│   ├── debugging.md
│   └── migration.md
├── workflows/
│   ├── discover-and-verify.md
│   ├── build-a-page.md
│   ├── customize-a-component.md
│   ├── create-a-theme.md
│   ├── debug-a-project.md
│   └── release-checklist.md
├── examples/
│   ├── prompts.md
│   ├── project-audit.md
│   └── component-review.md
├── templates/
│   ├── implementation-plan.md
│   └── bug-report.md
└── scripts/
    ├── inspect-project.mjs
    └── verify-skill-links.mjs
```

## Installation

### Install into a project

Copy this repository's contents into the skill directory supported by your coding agent. For Codex-style project skills, a common location is:

```bash
mkdir -p .agents/skills/astryx-expert
cp -R /path/to/AstryxSkill/. .agents/skills/astryx-expert/
```

For other agents, use their documented skill discovery directory. Keep the whole folder structure; do not copy only `SKILL.md`, because the specialist references and workflows live alongside it.

### Install with Git

```bash
git clone https://github.com/ArtAstryx/AstryxSkill.git
```

Then copy the repository contents into the agent's skill directory.

## How the skill works

1. The agent reads `SKILL.md`.
2. It inspects the current project's package versions and existing instructions.
3. It uses the installed Astryx CLI and declarations to discover the APIs.
4. It loads only the relevant knowledge and workflow files.
5. It implements the requested interface and validates the result.

## Astryx CLI discovery

Astryx's CLI is versioned with the project. Check the installed CLI's help before using any command:

```bash
astryx --help
```

Typical workflows include:

```bash
astryx init
astryx search "date picker"
astryx build "analytics dashboard with KPI cards"
astryx component Button
astryx docs theming
astryx template <template-name> <output-path>
astryx doctor
```

Exact commands and arguments can vary by release. If `astryx` is not on PATH, use the project's local CLI or the package manager's execution command. Do not treat examples in this README as a substitute for the installed CLI's help.

## Core engineering principles

1. **Native first** — use verified Astryx components and primitives.
2. **Template first** — start pages from a suitable Astryx template when available.
3. **Docs first** — inspect component docs before using a component.
4. **Tokens first** — prefer semantic tokens over arbitrary colors and spacing.
5. **Accessibility first** — preserve keyboard behavior, focus, and semantic structure.
6. **Version aware** — match APIs and CLI to the installed release.
7. **No hallucinated APIs** — never invent components, props, tokens, imports, or CLI flags.
8. **Validate the build** — typecheck, test, build, and inspect the rendered UI.

## Accuracy and version policy

Astryx evolves. Component names, props, theme tokens, CLI commands, and package compatibility must be verified against the version installed in the target project. When documentation and local type declarations disagree, report the discrepancy and prioritize the installed package for compile-time correctness.

## Contributing

Contributions are welcome. Add verified component references, real examples, theme guidance, accessibility improvements, workflows, and corrections. Include the Astryx version used to verify API-specific claims. Avoid documenting guessed or outdated APIs.

## Disclaimer

Astryx Expert Skill is an independent community project. It is not affiliated with, maintained by, or endorsed by the Astryx maintainers. Astryx remains the source of truth for its official components, APIs, documentation, and releases.

## License

This project is distributed under the MIT License. See [`LICENSE`](LICENSE) for details.
