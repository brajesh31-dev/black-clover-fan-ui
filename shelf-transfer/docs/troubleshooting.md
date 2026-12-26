# Shelf Transfer: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

The expected independent fixture result is West · 3/6; inspect `#shelves h3` after native events. Model: Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. The separate v0.1.1 software-only preview omits HTML and artwork, including neutral SVG images; test compatible consumer-provided markup, native controls and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Read shelf headings and conserved total. The status explains rejected transfer; native direction buttons expose operation.

**Local export limit:** Toy storage allocation, not real logistics or safe stacking calculations. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Units range1–5; a transfer changes both shelves atomically only if both remain 0..6, preserving total8. Rejected requests do not enter history. Undo restores pair without clearing prior status, which can therefore remain stale; use shelf headings and total to validate accepted state.
