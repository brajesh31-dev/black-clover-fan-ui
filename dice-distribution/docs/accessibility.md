# Dice Distribution: keyboard and feedback review

The count and per-sum labels report exact frequencies without needing bar length. Range inputs are native.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved.

### Control inventory

- `#a` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "6"}
- `#b` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "6"}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 12 equally likely model combinations at `#total`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
