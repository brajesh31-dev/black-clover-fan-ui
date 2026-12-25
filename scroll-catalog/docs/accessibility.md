# Scroll Catalog: keyboard and feedback review

Named dynamic buttons are keyboard activatable; detail text conveys selected record. Filter changes replace buttons.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

### Control inventory

- `#query` — input search; declared attributes {"type": "search"}
- `#shelf` — select ; options All, East, West
- `#order` — select ; options title, pages
- `#clear` — button ; declared attributes {}

### Output feedback

The fixture expects Garden record · East shelf · 21 pages at `#detail`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
