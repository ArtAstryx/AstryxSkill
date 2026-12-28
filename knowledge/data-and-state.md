# Data and UI State

For every data-driven view, consider:
- Initial loading
- Background refresh
- Empty result
- No search matches
- Partial data
- Permission denied
- Network failure
- Server validation error
- Successful mutation
- Stale/conflicting data

Use verified Astryx components for these states when available. Do not ship decorative controls with no handler. Prevent accidental duplicate submissions while pending and preserve user input safely after errors.
