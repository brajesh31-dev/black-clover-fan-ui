# Ink Gradient: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#values` → **#000000#808080#FFFFFF** after the actions below.

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#n` with value `3`.

### Additional manual boundary case

Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses swatch sequence exactly.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
