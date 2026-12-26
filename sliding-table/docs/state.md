# Sliding Table: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value Solved!.

Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The permutation is fixed on Reset, not randomized; blank and nonadjacent tiles remain native disabled controls. Solved also disables further tile moves, but Undo can restore preceding board snapshot and Reset reopens original puzzle. The raw click callback assumes a legal enabled tile; do not bypass disabled state. Buttons rebuilt on every redraw without explicit focus restoration.

### Input targets

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p)

Local deterministic number puzzle only. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
