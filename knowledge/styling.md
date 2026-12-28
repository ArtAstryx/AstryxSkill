# Styling

## Priority

1. Native component props and composition
2. Theme tokens and CSS custom properties
3. Documented theme customization
4. Supported `className` styling
5. Documented `xstyle` integration
6. Swizzling/source customization when justified

## CSS and Tailwind

Use the application's existing styling system. Check CSS import order, cascade layers, specificity, and global resets. Avoid selectors that target undocumented internal markup.

## StyleX

Astryx authors its styles with StyleX. That does not automatically mean consumer applications need a StyleX build plugin. Use the documented consumer API. Pass `xstyle` only when the component explicitly supports it.

## Debugging

Inspect computed styles and loaded stylesheets. Fix the root cause rather than layering arbitrary overrides.
