# Bookmark Print: keyboard and feedback review

Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

### Control inventory

- `#name` — input ; declared attributes {"value": "GC", "maxlength": "3"}
- `#shape` — select ; options Diamond, Circle, Leaf
- `#color` — select ; options #427151, #ae944f
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects YN at `#initial`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
