# Reading Estimate: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#estimate` and value 1.00 model hours left · 2.00 total.

Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Reducing total pages updates the native completed-page range maximum before reading its current value; the browser range behavior normalizes that value into the new bound. The source does not maintain a separate saved page count to recover after increasing total again. Durations display two decimals in model hours, not actual reading speed advice or time estimates for a person.

### Input targets

- `#pages` — input range; declared attributes {"type": "range", "min": "20", "max": "240", "step": "10", "value": "120"}
- `#done` — input range; declared attributes {"type": "range", "min": "0", "max": "120", "value": "30"}
- `#rate` — input range; declared attributes {"type": "range", "min": "5", "max": "60", "step": "5", "value": "30"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#progress` (div)
- `#page-label` (p)
- `#estimate` (p)
- `#status` (p)

Educational estimate, no actual reading performance prediction. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
