# Shelf Transfer: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#shelves h3` and value West · 3/6.

Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#units` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "2"}
- `#right` — button ; declared attributes {}
- `#left` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#shelves` (div)
- `#total` (p)
- `#status` (p)

Toy storage allocation, not real logistics or safe stacking calculations. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
