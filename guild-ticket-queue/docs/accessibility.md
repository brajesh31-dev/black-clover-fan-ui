# Guild Ticket Queue: keyboard and feedback review

Read actual next-ticket text and ordered list. Disabled call and undo reflect current list and history.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

### Control inventory

- `#name` — input ; declared attributes {"value": "Garden visitor", "maxlength": "24"}
- `#priority` — select ; options 0, 1
- `#issue` — button ; declared attributes {}
- `#call` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output feedback

The fixture expects NEXT · Garden visitor at `#next`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
