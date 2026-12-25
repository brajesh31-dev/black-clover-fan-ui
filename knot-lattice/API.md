# Knot Lattice: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#lattice` (svg)
- `#edges` (g)
- `#vertices` (g)
- `#odd` (p)
- `#controls` (div)
- `#status` (p)

## Model and exact expected fixture

Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately.

Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph.

`#odd` should read Odd degree: B, C after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). An abstract decorative graph, not a real route or physical lattice model.

Accessibility: Buttons expose aria-pressed and endpoint names; text lists odd degrees independently of node shading. Redraw may replace focus.
