# Sliding Table: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Tile 7`.
2. Named `Tile 8`.

Expected: Solved! at `#result`. Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

Named tile buttons identify value and legal movement is disabled for others. The status explicitly announces solved/order; redraw may move focus. Local deterministic number puzzle only. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
