# Garden Fountain: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pairs` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "3"}
- `#height` — input range; declared attributes {"type": "range", "min": "30", "max": "130", "value": "90"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#fountain` (svg)
- `#arcs` (g)
- `#status` (p)

## Model and exact expected fixture

For each chosen pair index and direction, the program constructs a quadratic decorative curve from center to symmetric endpoint. Height controls control-point elevation; summary is twice pair count.

Set five pairs for ten model arcs. Change height to 130; curve path coordinates update while count stays ten. Export captures actual vector geometry.

`#summary` should read 10 MODEL ARCS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Pure ornament SVG; no real water systems, pressure, physical construction or hazardous advice.

Accessibility: Native range controls and numerical arc count give nonvisual feedback. Decorative line shape is secondary.
