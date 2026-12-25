# Bookmark Print: working usage tutorial

Create a decorative bookmark with personalized initial, border motif and ribbon color; export a printable standalone SVG.

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#name` with value `YN`.
2. Value `#shape` with value `Circle`.

Expected `#initial` = **YN**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local generic SVG bookmark, no official logo or character imagery.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
