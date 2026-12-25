# Letter Route: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#from` — select ; options Gate, Hall, Study, Garden, Library
- `#to` — select ; options Library, Gate, Hall, Study, Garden
- `#closed` — input checkbox; declared attributes {"type": "checkbox"}

- `#summary` (span)
- `#map` (svg)
- `#edges` (g)
- `#nodes` (g)
- `#path` (p)
- `#status` (p)

## Model and exact expected fixture

Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

`#path` should read Gate → Garden → Study → Library · 3 hops after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Imaginary tiny graph, not real travel, tactical or navigation advice.

Accessibility: Route text explicitly names stops and hop count; checkbox and selects are native. Color is redundant to the route output.
