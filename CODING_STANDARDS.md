# Coding Standards

Judgement calls for the review agent. Mechanical rules belong in the linter or CI, not here.

## UI

- Don't set a Tailwind utility statically when the same utility is toggled at runtime (for example `bg-white` in the base class string and again in `update()`). Tailwind's output order decides the winner, not the order in the class attribute, so the static class can silently override the toggle. Keep runtime-toggled utilities out of the base string, and check the compiled CSS when both are needed.
- Prefer a library's own capability queries over reimplemented index arithmetic for boundary state (for example Embla's `canScrollPrev()`/`canScrollNext()` over `selectedIndex >= slideCount - 1`). The library accounts for `align`, `dragFree`, looping, and slides-per-view; arithmetic does not.
- Before introducing a new utility or class name, check whether an existing one already expresses the intent (for example, a `no-scrollbar` class that is used but not defined): define or extend the existing name instead of adding a second convention for the same behaviour.
- Check text contrast before placing copy on a brand fill (WCAG AA: 4.5:1 for body text, 3:1 for large text). When the brand colour cannot meet it, surface the trade-off to the developer and propose a fix (change the fill, add a scrim, or use a dark text token) instead of shipping it silently. Known accepted exception: white on `mango-gold` for the header CTA, mandated by the brand palette.
