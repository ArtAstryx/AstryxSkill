# Themes and Design Tokens

## Workflow

1. Inspect installed theme packages and the active theme.
2. Read the matching theme documentation.
3. Discover supported CSS custom properties/tokens.
4. Decide whether to select, configure, extend, or override.
5. Apply the smallest documented change.
6. Check light/dark modes and interaction states.

## Token rules

- Prefer semantic tokens over arbitrary hex values and pixel values.
- Never invent token names.
- Keep typography, spacing, radii, borders, and shadows coherent.
- Check text, icon, focus, selected, disabled, and destructive states.
- Preserve contrast and visible focus.

## Dark mode

Verify the installed release's documented theme switching mechanism. Do not create a second competing theme system.

## Overrides

Use documented CSS custom properties or theme extension APIs. Avoid private internal class names and broad `!important` overrides.
