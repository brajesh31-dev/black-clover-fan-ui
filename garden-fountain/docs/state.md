# Garden Fountain: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

For each chosen pair index and direction, the program constructs a quadratic decorative curve from center to symmetric endpoint. Height controls control-point elevation; summary is twice pair count.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 10 MODEL ARCS.

Set five pairs for ten model arcs. Change height to 130; curve path coordinates update while count stays ten. Export captures actual vector geometry.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Each arc is a quadratic Bézier curve with chosen height determining its control-point y coordinate, not necessarily actual curve apex or physical water height. Endpoints fixed y202 and symmetric x spacing. Exactly two arcs per pair; SVG source describes decorative vector geometry only, not fluid flow, pump settings or material construction. Existing SVG export uses current original fountain host markup, no independent raster art included; not executed in this review.

### Input targets

- `#pairs` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "3"}
- `#height` — input range; declared attributes {"type": "range", "min": "30", "max": "130", "value": "90"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#fountain` (svg)
- `#arcs` (g)
- `#status` (p)

Pure ornament SVG; no real water systems, pressure, physical construction or hazardous advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
