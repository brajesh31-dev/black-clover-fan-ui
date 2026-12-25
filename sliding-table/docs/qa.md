# Sliding Table: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#result` → **Solved!** after the actions below.

1. Named `Tile 7`.
2. Named `Tile 8`.

### Additional manual boundary case

Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Named tile buttons identify value and legal movement is disabled for others. The status explicitly announces solved/order; redraw may move focus.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
