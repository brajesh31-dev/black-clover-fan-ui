# Spiral Page: working usage tutorial

Draw an illustrative Archimedean spiral using turn count and radial extent; export the exact geometric path SVG.

The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors.

Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#turns` with value `5`.

Expected `#summary` = **5 TURNS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Decorative geometry only, not manufacturing, real scale, or occult instructions.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
