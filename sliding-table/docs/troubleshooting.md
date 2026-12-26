# Sliding Table: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

The expected independent fixture result is Solved!; inspect `#result` after native events. Model: A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.1.1 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Named tile buttons identify value and legal movement is disabled for others. The status explicitly announces solved/order; redraw may move focus.

**Local export limit:** Local deterministic number puzzle only. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
