# Registration Ledger: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"value": "Asta", "maxlength": "35"}
- `#code` — input ; declared attributes {"value": "GC-101", "maxlength": "15"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#records` (div)
- `#status` (p)

## Model and exact expected fixture

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

`#summary` should read 2 READERS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Artificial records and local JSON export; do not enter personal identifiers.

Accessibility: Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.
