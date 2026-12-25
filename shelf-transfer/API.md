# Shelf Transfer: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#units` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "2"}
- `#right` — button ; declared attributes {}
- `#left` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

- `#summary` (span)
- `#shelves` (div)
- `#total` (p)
- `#status` (p)

## Model and exact expected fixture

Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

`#shelves h3` should read West · 3/6 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Toy storage allocation, not real logistics or safe stacking calculations.

Accessibility: Read shelf headings and conserved total. The status explains rejected transfer; native direction buttons expose operation.
