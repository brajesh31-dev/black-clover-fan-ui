# Report Editor: keyboard and feedback review

Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

### Control inventory

- `#title` — input ; declared attributes {"maxlength": "50", "value": "Library report"}
- `#body` — textarea ; declared attributes {"maxlength": "240"}
- `#save` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output feedback

The fixture expects 3 words · 18/240 characters at `#count`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
