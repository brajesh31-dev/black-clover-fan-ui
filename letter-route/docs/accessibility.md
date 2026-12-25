# Letter Route: keyboard and feedback review

Route text explicitly names stops and hop count; checkbox and selects are native. Color is redundant to the route output.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

### Control inventory

- `#from` — select ; options Gate, Hall, Study, Garden, Library
- `#to` — select ; options Library, Gate, Hall, Study, Garden
- `#closed` — input checkbox; declared attributes {"type": "checkbox"}

### Output feedback

The fixture expects Gate → Garden → Study → Library · 3 hops at `#path`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
