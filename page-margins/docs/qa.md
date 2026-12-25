# Page Margins: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#area` → **170.0 × 170.0 · 28900.0 model square units** after the actions below.

1. Value `#width` with value `200`.
2. Value `#ratio` with value `1`.
3. Value `#margin` with value `15`.

### Additional manual boundary case

Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area.

Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Text reports dimensions and area independently of the outline. Native range/select inputs support keyboard use.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
