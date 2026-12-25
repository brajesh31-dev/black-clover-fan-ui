# Letter Route: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#path` → **Gate → Garden → Study → Library · 3 hops** after the actions below.

1. Click `#closed`.

### Additional manual boundary case

The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Route text explicitly names stops and hop count; checkbox and selects are native. Color is redundant to the route output.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
