# Ink Gradient: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input color; declared attributes {"type": "color", "value": "#265d43"}
- `#b` — input color; declared attributes {"type": "color", "value": "#c0a45a"}
- `#n` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "5"}
- `#swap` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#gradient` (svg)
- `#swatches` (g)
- `#values` (div)
- `#status` (p)

## Model and exact expected fixture

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate RGB channels; one-unit floating-point half-rounding differences can prevent exact byte-for-byte reversal.

Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

`#values` should read #000000#808080#FFFFFF after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Digital colors only, local SVG export; not pigments or material prescriptions.

Accessibility: Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.
