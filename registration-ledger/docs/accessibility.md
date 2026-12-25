# Registration Ledger: keyboard and feedback review

Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

### Control inventory

- `#name` — input ; declared attributes {"value": "Asta", "maxlength": "35"}
- `#code` — input ; declared attributes {"value": "GC-101", "maxlength": "15"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 2 READERS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
