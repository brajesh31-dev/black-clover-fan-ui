# Rosette Geometry: keyboard and feedback review

Native named ranges and color controls are keyboard operable. Summary names petal count independently of artwork.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

### Control inventory

- `#n` — input range; declared attributes {"type": "range", "min": "5", "max": "12", "value": "6"}
- `#color` — select ; options #3c7754, #a78d4e, #5b6d88
- `#gap` — input range; declared attributes {"type": "range", "min": "8", "max": "35", "value": "18"}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 9 DECORATIVE PETALS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
