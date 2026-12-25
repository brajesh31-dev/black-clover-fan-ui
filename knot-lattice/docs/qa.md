# Knot Lattice: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#odd` → **Odd degree: B, C** after the actions below.

1. Named `A–B`.
2. Named `A–C`.

### Additional manual boundary case

Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph.

Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Buttons expose aria-pressed and endpoint names; text lists odd degrees independently of node shading. Redraw may replace focus.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
