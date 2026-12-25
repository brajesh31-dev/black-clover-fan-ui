# Guild Calendar: keyboard and feedback review

Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

### Control inventory

- `#start` — input time; declared attributes {"type": "time", "value": "09:15"}
- `#duration` — input range; declared attributes {"type": "range", "min": "15", "max": "180", "step": "15", "value": "60"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 2 CONFLICTS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
