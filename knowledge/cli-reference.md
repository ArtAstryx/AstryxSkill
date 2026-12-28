# CLI Reference

Astryx CLI is the primary discovery interface. CLI commands and arguments can evolve, so start with:

```bash
astryx --help
```

If the global command is unavailable, use the project's local CLI via its package manager.

## Common workflows

```bash
astryx init
astryx search "date picker"
astryx build "analytics dashboard with KPI cards"
astryx component Button
astryx docs theming
astryx template <template-name> <output-path>
astryx doctor
```

These are representative workflows; verify exact syntax in the installed CLI's help.

## Use the CLI for

- `search`: discover relevant components, patterns, and docs.
- `build`: identify a starting page template and missing pieces.
- `component`: inspect the full component API and example.
- `docs`: read a topic or feature guide.
- `template`: inspect or scaffold a page/block template.
- `doctor`: diagnose project setup and implementation issues.
- `init`: initialize the project and create/update agent guidance.

## Evidence record

For non-trivial work, record Core and CLI versions, command output, component APIs inspected, and validation commands. Do not report a command as successful unless it was executed.
