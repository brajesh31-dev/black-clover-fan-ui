# Dice Distribution: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#total` and value 12 equally likely model combinations.

Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The model enumerates ordered pairs, not random rolls; count depends on two native bounded positive integer side choices. Frequency bar widths divide by maximum observed frequency, not total combinations. To interpret true modeled probability divide frequency by total separately; the existing UI labels counts. No stakes, odds-setting service, bets, payouts or wagering behavior. Existing distribution JSON serialization uses numeric sum-string keys and exact counts, not probabilities; no export executed.

### Input targets

- `#a` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "6"}
- `#b` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "6"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#bars` (div)
- `#total` (p)
- `#status` (p)

Pure combinatorics demonstration, no gambling, odds advice or wagering. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
