# Installation and Setup

## Inspect before installing

- Identify package manager and lockfile.
- Check React and React DOM versions.
- Check Astryx Core, theme, and CLI versions.
- Inspect existing CSS entry points and providers.
- Read project-specific agent instructions.

## Install

Follow the official guide for the installed release. The upstream project documents React 19+ and installation of Core, a theme package, StyleX peer dependency, and the CLI. Confirm exact package versions and peer requirements for the release before changing dependencies.

Example package names used by the upstream getting-started guide:

```bash
npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex
npm install -D @astryxdesign/cli
```

Keep related Astryx packages version-compatible. Do not upgrade an existing app's React or package versions blindly.

## Initialize

Run:

```bash
npx @astryxdesign/cli init
```

or use the installed `astryx init` command if available. Initialization can write project guidance and setup instructions; inspect generated changes before accepting them.

## CSS and theme

Follow the generated guide and Core package README for the exact imports, CSS layer order, theme provider, and framework-specific setup. Do not invent import paths or provider props.

## Verify

Run the CLI help and diagnostics, then the project's typecheck, lint, tests, and production build. Check a representative rendered page.
