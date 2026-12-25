# Page Margins: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area.

The expected independent fixture result is 170.0 × 170.0 · 28900.0 model square units; inspect `#area` after native events. Model: Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Text reports dimensions and area independently of the outline. Native range/select inputs support keyboard use.

**Local export limit:** Model geometry, not actual printing tolerances or physical safety calculations. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
