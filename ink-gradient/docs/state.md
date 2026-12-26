# Ink Gradient: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate RGB channels; one-unit floating-point half-rounding differences can prevent exact byte-for-byte reversal.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#values` and value #000000#808080#FFFFFF.

Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — input color; declared attributes {"type": "color", "value": "#265d43"}
- `#b` — input color; declared attributes {"type": "color", "value": "#c0a45a"}
- `#n` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "5"}
- `#swap` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#gradient` (svg)
- `#swatches` (g)
- `#values` (div)
- `#status` (p)

Digital colors only, local SVG export; not pigments or material prescriptions. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

**Rounding boundary:** The SVG contains n discrete colored rectangles rather than a continuous gradient definition. Native n range2–8. Verified source-expression example: channel 0→3 at seven steps produces [0,1,1,2,2,3,3], but reversed swapped recomputation gives [0,0,1,2,2,3,3], from floating-point half-rounding. Do not assert exact reversal for all colors; existing three-swatch black/white fixture remains exact. Export the current original geometric SVG as gradient.svg, no image or material mixing advice.
