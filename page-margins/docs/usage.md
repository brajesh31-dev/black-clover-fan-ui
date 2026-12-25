# Page Margins: working usage tutorial

Adjust modeled page size, aspect ratio and border margin to calculate printable area with exact dimensions.

Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product.

Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#width` with value `200`.
2. Value `#ratio` with value `1`.
3. Value `#margin` with value `15`.

Expected `#area` = **170.0 × 170.0 · 28900.0 model square units**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Model geometry, not actual printing tolerances or physical safety calculations.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
