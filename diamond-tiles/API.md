# Diamond Tiles: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#tiles` (div)
- `#counts` (p)
- `#status` (p)

## Model and exact expected fixture

Nine tile values initially repeat Emerald, Gold, Ivory three times. First click stores selection, second swaps two positions if distinct. Snapshots preserve old permutation and undo restores it.

Select Tile 1 Emerald: summary requests second tile. Choose Tile 2 Gold and read new tile labels. Counts remain three each. Undo restores both positions and clears selection.

`#summary` should read SELECT SECOND TILE after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). A local decorative permutation exercise, no real inventory or value assignment.

Accessibility: Each tile exposes index/color name and aria-pressed. Native buttons replaced on redraw may lose focus; inspect keyboard transitions.
