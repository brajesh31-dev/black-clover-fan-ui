# Ink Gradient: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#values` → **#000000#808080#FFFFFF** after the actions below.

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#n` with value `3`.

### Additional manual boundary case

Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate RGB channels; one-unit floating-point half-rounding differences can prevent exact byte-for-byte reversal.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

**Rounding boundary:** The SVG contains n discrete colored rectangles rather than a continuous gradient definition. Native n range2–8. Verified source-expression example: channel 0→3 at seven steps produces [0,1,1,2,2,3,3], but reversed swapped recomputation gives [0,0,1,2,2,3,3], from floating-point half-rounding. Do not assert exact reversal for all colors; existing three-swatch black/white fixture remains exact. Export the current original geometric SVG as gradient.svg, no image or material mixing advice.
