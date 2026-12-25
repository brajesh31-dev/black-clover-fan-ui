# Diamond Tiles: working usage tutorial

Choose two colored geometric tiles to swap positions, retain the palette counts and undo the most recent swap.

Nine tile values initially repeat Emerald, Gold, Ivory three times. First click stores selection, second swaps two positions if distinct. Snapshots preserve old permutation and undo restores it.

Select Tile 1 Emerald: summary requests second tile. Choose Tile 2 Gold and read new tile labels. Counts remain three each. Undo restores both positions and clears selection.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Tile 1 Emerald`.

Expected `#summary` = **SELECT SECOND TILE**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. A local decorative permutation exercise, no real inventory or value assignment.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
