# Spiral Page: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#turns` — input range; declared attributes {"type": "range", "min": "1", "max": "8", "value": "3"}
- `#radius` — input range; declared attributes {"type": "range", "min": "30", "max": "120", "value": "100"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#spiral` (svg)
- `#curve` (path)
- `#length` (p)
- `#status` (p)

## Model and exact expected fixture

The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors.

Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image.

`#summary` should read 5 TURNS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative geometry only, not manufacturing, real scale, or occult instructions.

Accessibility: The summary names turns and model length. Native ranges provide keyboard interaction; graph is not required to read output.
