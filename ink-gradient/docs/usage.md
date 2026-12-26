# Ink Gradient: working usage tutorial

Generate a sequence of interpolated RGB color swatches between two digital inks, select swatch count, and export a real SVG gradient strip.

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate RGB channels; one-unit floating-point half-rounding differences can prevent exact byte-for-byte reversal.

Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#n` with value `3`.

Expected `#values` = **#000000#808080#FFFFFF**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Digital colors only, local SVG export; not pigments or material prescriptions.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
