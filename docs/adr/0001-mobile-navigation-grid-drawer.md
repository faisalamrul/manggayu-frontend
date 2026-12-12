# Grid drawer for mobile navigation

On mobile the header uses a collapsible two-column grid drawer instead of the single horizontal scroll row chosen in issue #14; desktop keeps the horizontal row. The grid keeps every destination visible without horizontal scrolling, and a two-column layout stays readable as menu items grow. Beranda spans the full width, and the existing brand tokens (`warm-cream`, `mango-gold`, `mango-gold-hover`, `ink-dark`) are reused rather than adding near-duplicate colors from the mockup.

## Considered Options

- **Keep the horizontal scroll row** (the #14 decision): compact, but hides items off-screen and is hard to scan.
- **Full-screen overlay drawer**: more chrome, scroll locking, and focus management than this page needs; the accordion drawer pushes content instead and stays keyboard-friendly.
