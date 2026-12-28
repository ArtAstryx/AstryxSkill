# Migration

1. Identify current and target versions.
2. Read release notes and breaking changes.
3. Check Core, theme, and CLI compatibility.
4. Run baseline tests/build.
5. Use only migration tools documented for the target release.
6. Review generated diffs.
7. Search for deprecated imports and props.
8. Re-verify changed APIs.
9. Run typecheck, lint, tests, production build, and visual checks.

Do not apply a codemod from another major version without checking compatibility.
