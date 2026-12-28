# Performance

- Use documented package entry points.
- Avoid importing an entire package namespace when supported granular imports exist.
- Measure before optimizing.
- Keep expensive work out of hot render paths.
- Avoid unnecessary effects and duplicated state.
- Lazy-load routes or heavy feature areas where appropriate.
- Optimize images and fonts.
- Check bundle output after adding dependencies.
- Do not use private deep imports for bundle optimization unless supported.
