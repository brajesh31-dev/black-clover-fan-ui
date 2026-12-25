# Shelf Transfer: keyboard and feedback review

Read shelf headings and conserved total. The status explains rejected transfer; native direction buttons expose operation.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

### Control inventory

- `#units` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "2"}
- `#right` — button ; declared attributes {}
- `#left` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output feedback

The fixture expects West · 3/6 at `#shelves h3`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
