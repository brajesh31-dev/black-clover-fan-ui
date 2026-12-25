# Rosette Geometry: working usage tutorial

Compose a purely decorative botanical rosette using petals, color and central gap; export a generic original SVG, not any series emblem.

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#n` with value `9`.
2. Value `#gap` with value `30`.

Expected `#summary` = **9 DECORATIVE PETALS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
