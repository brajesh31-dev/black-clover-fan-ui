# Reading Estimate: keyboard and feedback review

Read actual progress, count and numeric model estimate; do not rely on progress bar only.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

### Control inventory

- `#pages` — input range; declared attributes {"type": "range", "min": "20", "max": "240", "step": "10", "value": "120"}
- `#done` — input range; declared attributes {"type": "range", "min": "0", "max": "120", "value": "30"}
- `#rate` — input range; declared attributes {"type": "range", "min": "5", "max": "60", "step": "5", "value": "30"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 1.00 model hours left · 2.00 total at `#estimate`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
