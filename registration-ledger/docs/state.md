# Registration Ledger: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

**State-lifecycle boundary:** Code normalization is trim + uppercase; accepts one or more A–Z/digits/hyphens (not a real identity or credential validator). Names need only nonempty and may repeat. Undo examines last removed record; if a newly added matching code conflicts, it leaves the undo stack intact and reports refusal rather than discarding history. Allowed restore appends to end, not original row position. JSON export preserves current array order with name/code, two-space indent/trailing newline. Avoid real personal identifiers.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2 READERS.

Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#name` — input ; declared attributes {"value": "Asta", "maxlength": "35"}
- `#code` — input ; declared attributes {"value": "GC-101", "maxlength": "15"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#records` (div)
- `#status` (p)

Artificial records and local JSON export; do not enter personal identifiers. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
