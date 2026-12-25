# Rosette Geometry: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 9 DECORATIVE PETALS.

Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#n` — input range; declared attributes {"type": "range", "min": "5", "max": "12", "value": "6"}
- `#color` — select ; options #3c7754, #a78d4e, #5b6d88
- `#gap` — input range; declared attributes {"type": "range", "min": "8", "max": "35", "value": "18"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#rosette` (svg)
- `#petals` (g)
- `#center` (circle)
- `#status` (p)

Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
