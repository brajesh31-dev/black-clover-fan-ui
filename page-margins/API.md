# Page Margins: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#width` — input range; declared attributes {"type": "range", "min": "80", "max": "240", "step": "10", "value": "160"}
- `#ratio` — select ; options 1.5, 1, 0.75
- `#margin` — input range; declared attributes {"type": "range", "min": "0", "max": "30", "value": "10"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#sheet` (svg)
- `#outer` (rect)
- `#inner` (rect)
- `#area` (p)
- `#status` (p)

## Model and exact expected fixture

Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product.

Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area.

`#area` should read 170.0 × 170.0 · 28900.0 model square units after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Model geometry, not actual printing tolerances or physical safety calculations.

Accessibility: Text reports dimensions and area independently of the outline. Native range/select inputs support keyboard use.
