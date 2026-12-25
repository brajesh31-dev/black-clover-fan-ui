# Sliding Table: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves.

Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

`#result` should read Solved! after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local deterministic number puzzle only.

Accessibility: Named tile buttons identify value and legal movement is disabled for others. The status explicitly announces solved/order; redraw may move focus.
