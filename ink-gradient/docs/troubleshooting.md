# Ink Gradient: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

The expected independent fixture result is #000000#808080#FFFFFF; inspect `#values` after native events. Model: RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate RGB channels; one-unit floating-point half-rounding differences can prevent exact byte-for-byte reversal.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. The separate v0.1.1 software-only preview omits HTML and artwork, including neutral SVG images; test compatible consumer-provided markup, native controls and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

**Local export limit:** Digital colors only, local SVG export; not pigments or material prescriptions. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** The SVG contains n discrete colored rectangles rather than a continuous gradient definition. Native n range2–8. Verified source-expression example: channel 0→3 at seven steps produces [0,1,1,2,2,3,3], but reversed swapped recomputation gives [0,0,1,2,2,3,3], from floating-point half-rounding. Do not assert exact reversal for all colors; existing three-swatch black/white fixture remains exact. Export the current original geometric SVG as gradient.svg, no image or material mixing advice.
