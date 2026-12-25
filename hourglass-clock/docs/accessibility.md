# Hourglass Clock: keyboard and feedback review

Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

### Control inventory

- `#duration` — select ; options 10, 20, 30
- `#start` — button ; declared attributes {}
- `#pause` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects PAUSED / READY at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
