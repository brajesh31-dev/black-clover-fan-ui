# Knot Lattice: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#odd` and value Odd degree: B, C.

Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Selected edges are binary undirected links; degree counts endpoints, not route length or order of clicks. The graph retains all four vertices, including isolated vertices with degree zero. Odd-degree label lists vertices in A/B/C/D object-key order. An all-even degree list alone is not a connectivity proof or route-finding result. Every draw rebuilds the edge buttons and does not explicitly restore focus to the prior button; evaluate next keyboard focus in the browser.

### Input targets

- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#lattice` (svg)
- `#edges` (g)
- `#vertices` (g)
- `#odd` (p)
- `#controls` (div)
- `#status` (p)

An abstract decorative graph, not a real route or physical lattice model. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
