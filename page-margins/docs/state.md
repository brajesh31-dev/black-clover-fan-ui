# Page Margins: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#area` and value 170.0 × 170.0 · 28900.0 model square units.

Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Displayed dimensions and area are model units, not millimetres or a real imposition/cutting instruction. The ratio is height/width (1.5 tall,1 square,.75 wide); margin applied equally on all four sides and effective margin capped at half dimensions. The scaled SVG diagram changes its view scale on dimension edits, so compare numeric output rather than visual pixel widths as physical measurements. Runtime listens input for ratio select as well.

### Input targets

- `#width` — input range; declared attributes {"type": "range", "min": "80", "max": "240", "step": "10", "value": "160"}
- `#ratio` — select ; options 1.5, 1, 0.75
- `#margin` — input range; declared attributes {"type": "range", "min": "0", "max": "30", "value": "10"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#sheet` (svg)
- `#outer` (rect)
- `#inner` (rect)
- `#area` (p)
- `#status` (p)

Model geometry, not actual printing tolerances or physical safety calculations. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
