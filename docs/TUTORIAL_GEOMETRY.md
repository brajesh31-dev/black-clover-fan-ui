# Decorative mathematical and manuscript workshop

Use mathematical curves, relative ratios, native toggles and local puzzles to illustrate state transitions. These are fictional geometry, not actual astronomy, engineering or tactical guidance. Compare model output after each input.

## Rosette Geometry

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

**Practice:** Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

**Accessibility:** Native named ranges and color controls are keyboard operable. Summary names petal count independently of artwork.

**Boundary:** Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction. Review [source guide](../rosette-geometry/README.md), [fixture](../rosette-geometry/examples/scenario.json) and [actual selector contract](../rosette-geometry/API.md).

## Ink Gradient

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate channels; one-unit differences at floating-point half-rounding ties can prevent exact byte-for-byte reversal.

**Practice:** Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

**Accessibility:** Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

**Boundary:** Digital colors only, local SVG export; not pigments or material prescriptions. Review [source guide](../ink-gradient/README.md), [fixture](../ink-gradient/examples/scenario.json) and [actual selector contract](../ink-gradient/API.md).

## Diamond Tiles

Nine tile values initially repeat Emerald, Gold, Ivory three times. First click stores selection, second swaps two positions if distinct. Snapshots preserve old permutation and undo restores it.

**Practice:** Select Tile 1 Emerald: summary requests second tile. Choose Tile 2 Gold and read new tile labels. Counts remain three each. Undo restores both positions and clears selection.

**Accessibility:** Each tile exposes index/color name and aria-pressed. Native buttons replaced on redraw may lose focus; inspect keyboard transitions.

**Boundary:** A local decorative permutation exercise, no real inventory or value assignment. Review [source guide](../diamond-tiles/README.md), [fixture](../diamond-tiles/examples/scenario.json) and [actual selector contract](../diamond-tiles/API.md).

## Knot Lattice

Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately.

**Practice:** Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph.

**Accessibility:** Buttons expose aria-pressed and endpoint names; text lists odd degrees independently of node shading. Redraw may replace focus.

**Boundary:** An abstract decorative graph, not a real route or physical lattice model. Review [source guide](../knot-lattice/README.md), [fixture](../knot-lattice/examples/scenario.json) and [actual selector contract](../knot-lattice/API.md).

## Spiral Page

The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors.

**Practice:** Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image.

**Accessibility:** The summary names turns and model length. Native ranges provide keyboard interaction; graph is not required to read output.

**Boundary:** Decorative geometry only, not manufacturing, real scale, or occult instructions. Review [source guide](../spiral-page/README.md), [fixture](../spiral-page/examples/scenario.json) and [actual selector contract](../spiral-page/API.md).

## Reading Estimate

Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total.

**Practice:** Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

**Accessibility:** Read actual progress, count and numeric model estimate; do not rely on progress bar only.

**Boundary:** Educational estimate, no actual reading performance prediction. Review [source guide](../reading-estimate/README.md), [fixture](../reading-estimate/examples/scenario.json) and [actual selector contract](../reading-estimate/API.md).

## Scroll Catalog

Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list.

**Practice:** Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

**Accessibility:** Named dynamic buttons are keyboard activatable; detail text conveys selected record. Filter changes replace buttons.

**Boundary:** Fictional archive, not real catalog or lending service. Review [source guide](../scroll-catalog/README.md), [fixture](../scroll-catalog/examples/scenario.json) and [actual selector contract](../scroll-catalog/API.md).

## Page Margins

Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product.

**Practice:** Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area.

**Accessibility:** Text reports dimensions and area independently of the outline. Native range/select inputs support keyboard use.

**Boundary:** Model geometry, not actual printing tolerances or physical safety calculations. Review [source guide](../page-margins/README.md), [fixture](../page-margins/examples/scenario.json) and [actual selector contract](../page-margins/API.md).

## Bookmark Print

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

**Practice:** Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

**Accessibility:** Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.

**Boundary:** Local generic SVG bookmark, no official logo or character imagery. Review [source guide](../bookmark-print/README.md), [fixture](../bookmark-print/examples/scenario.json) and [actual selector contract](../bookmark-print/API.md).

## Friendly Cipher

Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode.

**Practice:** The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched.

**Accessibility:** Native message and shift controls, output and character count expose state without color.

**Boundary:** Intentionally weak classroom toy; never use it to protect sensitive information. Review [source guide](../friendly-cipher/README.md), [fixture](../friendly-cipher/examples/scenario.json) and [actual selector contract](../friendly-cipher/API.md).

## Sliding Table

A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves.

**Practice:** Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent.

**Accessibility:** Named tile buttons identify value and legal movement is disabled for others. The status explicitly announces solved/order; redraw may move focus.

**Boundary:** Local deterministic number puzzle only. Review [source guide](../sliding-table/README.md), [fixture](../sliding-table/examples/scenario.json) and [actual selector contract](../sliding-table/API.md).

## Constellation Sequence

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

**Practice:** Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

**Accessibility:** Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.

**Boundary:** A fixed memory exercise, not random prediction or real star catalog. Review [source guide](../constellation-sequence/README.md), [fixture](../constellation-sequence/examples/scenario.json) and [actual selector contract](../constellation-sequence/API.md).

## Dice Distribution

Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency.

**Practice:** Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved.

**Accessibility:** The count and per-sum labels report exact frequencies without needing bar length. Range inputs are native.

**Boundary:** Pure combinatorics demonstration, no gambling, odds advice or wagering. Review [source guide](../dice-distribution/README.md), [fixture](../dice-distribution/examples/scenario.json) and [actual selector contract](../dice-distribution/API.md).

## Hourglass Clock

Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

**Practice:** Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

**Accessibility:** Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion.

**Boundary:** Local illustrative timer only, not a safety, medical or precision timing instrument. Review [source guide](../hourglass-clock/README.md), [fixture](../hourglass-clock/examples/scenario.json) and [actual selector contract](../hourglass-clock/API.md).

## Garden Fountain

For each chosen pair index and direction, the program constructs a quadratic decorative curve from center to symmetric endpoint. Height controls control-point elevation; summary is twice pair count.

**Practice:** Set five pairs for ten model arcs. Change height to 130; curve path coordinates update while count stays ten. Export captures actual vector geometry.

**Accessibility:** Native range controls and numerical arc count give nonvisual feedback. Decorative line shape is secondary.

**Boundary:** Pure ornament SVG; no real water systems, pressure, physical construction or hazardous advice. Review [source guide](../garden-fountain/README.md), [fixture](../garden-fountain/examples/scenario.json) and [actual selector contract](../garden-fountain/API.md).
