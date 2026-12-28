# Workflow: Discover and Verify

1. Inspect installed Astryx and CLI versions.
2. Run `astryx --help`.
3. Search the user's intent with `astryx search "<query>"`.
4. Inspect the candidate with `astryx component <Name>` or `astryx docs <topic>`.
5. Check local TypeScript declarations and exports if anything is unclear.
6. Record exact API facts and version.
7. Implement only after verification.
8. Run typecheck/build and report actual results.
