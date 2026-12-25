# Letter Route: working usage tutorial

Find the fewest-hop route between fictional guild desks by breadth-first search, and close a hallway to see an alternate path.

Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#closed`.

Expected `#path` = **Gate → Garden → Study → Library · 3 hops**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Imaginary tiny graph, not real travel, tactical or navigation advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
