# Sliding Table: working usage tutorial

Slide adjacent numbered tiles into the empty space of a solvable sample puzzle; detect solved order and undo legal moves.

A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves.

Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Tile 7`.
2. Named `Tile 8`.

Expected `#result` = **Solved!**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local deterministic number puzzle only.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
