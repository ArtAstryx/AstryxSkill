# Architecture

Astryx is a React design system built around typed components, themes, templates, documentation, and CLI tooling.

## Package roles

- `@astryxdesign/core`: core components, utilities, and theme integration.
- `@astryxdesign/cli`: component and docs discovery, page building, templates, themes, and project diagnostics.
- `@astryxdesign/theme-*`: published theme packages. Confirm available names and versions from the installed CLI/docs.
- `@astryxdesign/build`: specialized build tooling; do not add unless the official project setup requires it.
- Experimental or canary packages: use only when explicitly installed by the project.

## Consumer model

A typical application imports typed components and the documented CSS/theme assets. Astryx uses StyleX internally, but consumers generally retain freedom to style through supported `className` APIs, CSS, or Tailwind. Use `xstyle` only where the component documents it.

## Version source of truth

1. Installed package exports and TypeScript declarations
2. Version-matched official docs and CLI
3. Existing verified project usage
4. General React conventions

Do not let generic design-system knowledge override a verified Astryx API.
