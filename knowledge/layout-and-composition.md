# Layout and Composition

## Plan regions first

Describe the page as:
- Application frame
- Navigation
- Page heading and actions
- Main content
- Supporting panels
- Footer/status region

## Template-first principle

For a new page, run `astryx build "<page goal>"`. Use the recommended template and scaffold it with the installed CLI's documented template command. Preserve the template's frame, gap, and padding; replace content before rebuilding the structure.

## Composition

- Prefer native Astryx layout primitives where verified.
- Keep semantic HTML structure meaningful.
- Avoid wrapper components with no layout, behavior, or semantic purpose.
- Keep application-specific data and business logic outside the design-system component unless the documented API provides an extension point.
- Use responsive behavior intentionally.

## Validation

Test narrow viewports, long labels, empty content, and translated strings. Avoid fixed heights unless required by the design.
