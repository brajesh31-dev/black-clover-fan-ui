# Letter Route: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#path` and value Gate → Garden → Study → Library · 3 hops.

The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#from` — select ; options Gate, Hall, Study, Garden, Library
- `#to` — select ; options Library, Gate, Hall, Study, Garden
- `#closed` — input checkbox; declared attributes {"type": "checkbox"}

### Output targets

- `#summary` (span)
- `#map` (svg)
- `#edges` (g)
- `#nodes` (g)
- `#path` (p)
- `#status` (p)

Imaginary tiny graph, not real travel, tactical or navigation advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
