# Knot Lattice: working usage tutorial

Select edges between decorative lattice points and calculate the graph degree at each vertex; highlight nodes with odd degree.

Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately.

Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `A–B`.
2. Named `A–C`.

Expected `#odd` = **Odd degree: B, C**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. An abstract decorative graph, not a real route or physical lattice model.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
