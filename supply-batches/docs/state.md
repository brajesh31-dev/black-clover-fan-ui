# Supply Batches: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Integer token quantity divided by crate capacity yields floor quotient and modulus. Each full crate displays capacity; a final crate appears only when remainder is positive.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 5 full · 1 remainder.

Initial 26 tokens at capacity eight means three full and two remainder. Set capacity five for five full and one remainder. Select a divisible combination to see no partial crate.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#units` — input range; declared attributes {"type": "range", "min": "0", "max": "48", "value": "26"}
- `#capacity` — input range; declared attributes {"type": "range", "min": "3", "max": "12", "value": "8"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#crates` (div)
- `#result` (p)
- `#status` (p)

Toy arithmetic, no actual shipping, weight or storage guidance. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
