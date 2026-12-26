# Guild Calendar: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

**State-lifecycle boundary:** An empty native start time returns early, leaving previous result, card hit flags and summary visible without an invalid marker. Reset restores 09:15 and 60 minutes; otherwise choose a valid time to recalculate. Cross-midnight output wraps the displayed end only; it does not evaluate bookings on a following day. Strict overlap excludes touching boundaries.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2 CONFLICTS.

Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#start` — input time; declared attributes {"type": "time", "value": "09:15"}
- `#duration` — input range; declared attributes {"type": "range", "min": "15", "max": "180", "step": "15", "value": "60"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#schedule` (div)
- `#result` (p)
- `#status` (p)

A toy same-day calendar model, not real reservations or timezone scheduling. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
