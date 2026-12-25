# Rosette Geometry: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#n` — input range; declared attributes {"type": "range", "min": "5", "max": "12", "value": "6"}
- `#color` — select ; options #3c7754, #a78d4e, #5b6d88
- `#gap` — input range; declared attributes {"type": "range", "min": "8", "max": "35", "value": "18"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#rosette` (svg)
- `#petals` (g)
- `#center` (circle)
- `#status` (p)

## Model and exact expected fixture

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

`#summary` should read 9 DECORATIVE PETALS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction.

Accessibility: Native named ranges and color controls are keyboard operable. Summary names petal count independently of artwork.
