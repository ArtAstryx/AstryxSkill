# Component Engineering

## Discovery

Use `astryx search "<intent>"` to find relevant components. Then inspect each candidate using `astryx component <Name>`.

Verify:
- Exact export and import path
- Required and optional props
- Defaults and variants
- Controlled/uncontrolled behavior
- Event signatures
- Children, slots, and compound structure
- Accessibility and keyboard behavior
- Styling extension points
- Deprecated or experimental status

## Important

Astryx conventions may differ from other libraries. Some components use `label` rather than children for text; some boolean props may use `is` or `has` prefixes; inputs may use controlled `value` and `onChange`. These are examples of conventions to verify, not rules to blindly apply to every component.

## Documentation template

```text
Component:
Astryx version:
Import:
Purpose:
Required props:
Optional props:
Variants:
Events:
Composition:
Accessibility:
Styling:
Verified example:
Source/command:
```

Never fill unknown API fields with guesses.
