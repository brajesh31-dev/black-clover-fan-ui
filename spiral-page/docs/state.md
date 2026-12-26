# Spiral Page: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 5 TURNS.

Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The visible path data uses coordinates rounded to two decimal places, while the displayed polyline length adds distances between unrounded sampled points then rounds to one decimal. It is a 241-vertex approximation, not the exact continuous arc length or a physical measurement. The existing SVG export serializes the current visible path/host SVG; no separate illustration is embedded in that geometry. No SVG generated or downloaded in this documentation review.

### Input targets

- `#turns` — input range; declared attributes {"type": "range", "min": "1", "max": "8", "value": "3"}
- `#radius` — input range; declared attributes {"type": "range", "min": "30", "max": "120", "value": "100"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#spiral` (svg)
- `#curve` (path)
- `#length` (p)
- `#status` (p)

Decorative geometry only, not manufacturing, real scale, or occult instructions. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
