# Shelf Transfer: working usage tutorial

Move decorative indivisible tokens between two fictional shelves with capacity constraints while conserving the total.

Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#right`.

Expected `#shelves h3` = **West · 3/6**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Toy storage allocation, not real logistics or safe stacking calculations.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
