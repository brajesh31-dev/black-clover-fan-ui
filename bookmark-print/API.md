# Bookmark Print: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"value": "GC", "maxlength": "3"}
- `#shape` — select ; options Diamond, Circle, Leaf
- `#color` — select ; options #427151, #ae944f
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#bookmark` (svg)
- `#ribbon` (path)
- `#motif` (g)
- `#initial` (text)
- `#status` (p)

## Model and exact expected fixture

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

`#initial` should read YN after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local generic SVG bookmark, no official logo or character imagery.

Accessibility: Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.
