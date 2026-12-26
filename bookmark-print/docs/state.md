# Bookmark Print: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#initial` and value YN.

Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The source uses native text input capped at three UTF-16 code units in markup, then applies JavaScript uppercase conversion without trimming; the rendered string may expand for some Unicode mappings. Only three local vector motif centers and selected ribbon color change independently. Existing SVG serialization is a local decorative output, not an official emblem, approved artwork redistribution or printing instruction.

### Input targets

- `#name` — input ; declared attributes {"value": "GC", "maxlength": "3"}
- `#shape` — select ; options Diamond, Circle, Leaf
- `#color` — select ; options #427151, #ae944f
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#bookmark` (svg)
- `#ribbon` (path)
- `#motif` (g)
- `#initial` (text)
- `#status` (p)

Local generic SVG bookmark, no official logo or character imagery. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
