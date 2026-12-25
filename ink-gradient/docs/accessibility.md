# Ink Gradient: keyboard and feedback review

Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

### Control inventory

- `#a` — input color; declared attributes {"type": "color", "value": "#265d43"}
- `#b` — input color; declared attributes {"type": "color", "value": "#c0a45a"}
- `#n` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "5"}
- `#swap` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects #000000#808080#FFFFFF at `#values`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
