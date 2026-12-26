# Letter Route: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

The expected independent fixture result is Gate → Garden → Study → Library · 3 hops; inspect `#path` after native events. Model: Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. The separate v0.1.1 software-only preview omits HTML and artwork, including neutral SVG images; test compatible consumer-provided markup, native controls and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Route text explicitly names stops and hop count; checkbox and selects are native. Color is redundant to the route output.

**Local export limit:** Imaginary tiny graph, not real travel, tactical or navigation advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** This is a five-node abstract undirected graph with a single toggle disabling the Gate–Hall edge, not all connections to either node. Breadth-first search minimizes number of model hops, not geometry length; edge-array order resolves equal-hop alternatives. The displayed summary is constant and actual path/hop text conveys route. No real navigation or tactical use.
