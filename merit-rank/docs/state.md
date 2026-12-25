# Merit Rank: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four threshold pairs start at 0,20,50,80. Current points find the last threshold met; progress is fraction of the current tier interval. Increment/decrement adjusts five points clamped to zero through 100.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#badge` and value Archivist.

Set points to 49 and add five to reach 54, moving from Reader to Archivist. Subtract five reverses tier; compare 0 and 100 endpoints.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#points` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "27"}
- `#add` — button ; declared attributes {}
- `#sub` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#badge` (div)
- `#bar` (i)
- `#statusline` (p)
- `#status` (p)

Fictional arithmetic tiers only; no official membership or credential. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
