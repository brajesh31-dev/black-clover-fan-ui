# Independent DOM architecture

The gallery catalog is an ordered list and same-origin iframe. Every standalone page owns its own stylesheet, local JS closure, one decorative image, manifest and newly added fixture/contract. Do not mix IDs from multiple widgets in a single document. The new example host dispatches actual native changes, not a substitute model.

## Guild Job Board

Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled.

**Practice:** Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns.

**Accessibility:** Named dynamic buttons are native and disabled at completion. Check focus after columns redraw and read the explicit complete count.

**Boundary:** Fictional errands only, no real staffing or work tracking service. Review [source guide](../guild-job-board/README.md), [fixture](../guild-job-board/examples/scenario.json) and [actual selector contract](../guild-job-board/API.md).

## Guild Ticket Queue

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

**Practice:** Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

**Accessibility:** Read actual next-ticket text and ordered list. Disabled call and undo reflect current list and history.

**Boundary:** Fictional service labels only; not a real priority policy or booking. Review [source guide](../guild-ticket-queue/README.md), [fixture](../guild-ticket-queue/examples/scenario.json) and [actual selector contract](../guild-ticket-queue/API.md).

## Shelf Transfer

Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

**Practice:** Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

**Accessibility:** Read shelf headings and conserved total. The status explains rejected transfer; native direction buttons expose operation.

**Boundary:** Toy storage allocation, not real logistics or safe stacking calculations. Review [source guide](../shelf-transfer/README.md), [fixture](../shelf-transfer/examples/scenario.json) and [actual selector contract](../shelf-transfer/API.md).

## Report Editor

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

**Practice:** Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

**Accessibility:** Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.

**Boundary:** Local plain-text report download only; no persistence or external submission. Review [source guide](../report-editor/README.md), [fixture](../report-editor/examples/scenario.json) and [actual selector contract](../report-editor/API.md).

## Diamond Tiles

Nine tile values initially repeat Emerald, Gold, Ivory three times. First click stores selection, second swaps two positions if distinct. Snapshots preserve old permutation and undo restores it.

**Practice:** Select Tile 1 Emerald: summary requests second tile. Choose Tile 2 Gold and read new tile labels. Counts remain three each. Undo restores both positions and clears selection.

**Accessibility:** Each tile exposes index/color name and aria-pressed. Native buttons replaced on redraw may lose focus; inspect keyboard transitions.

**Boundary:** A local decorative permutation exercise, no real inventory or value assignment. Review [source guide](../diamond-tiles/README.md), [fixture](../diamond-tiles/examples/scenario.json) and [actual selector contract](../diamond-tiles/API.md).

## Reading Estimate

Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total.

**Practice:** Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

**Accessibility:** Read actual progress, count and numeric model estimate; do not rely on progress bar only.

**Boundary:** Educational estimate, no actual reading performance prediction. Review [source guide](../reading-estimate/README.md), [fixture](../reading-estimate/examples/scenario.json) and [actual selector contract](../reading-estimate/API.md).

## Bookmark Print

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

**Practice:** Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

**Accessibility:** Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.

**Boundary:** Local generic SVG bookmark, no official logo or character imagery. Review [source guide](../bookmark-print/README.md), [fixture](../bookmark-print/examples/scenario.json) and [actual selector contract](../bookmark-print/API.md).

## Constellation Sequence

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

**Practice:** Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

**Accessibility:** Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.

**Boundary:** A fixed memory exercise, not random prediction or real star catalog. Review [source guide](../constellation-sequence/README.md), [fixture](../constellation-sequence/examples/scenario.json) and [actual selector contract](../constellation-sequence/API.md).

## Garden Fountain

For each chosen pair index and direction, the program constructs a quadratic decorative curve from center to symmetric endpoint. Height controls control-point elevation; summary is twice pair count.

**Practice:** Set five pairs for ten model arcs. Change height to 130; curve path coordinates update while count stays ten. Export captures actual vector geometry.

**Accessibility:** Native range controls and numerical arc count give nonvisual feedback. Decorative line shape is secondary.

**Boundary:** Pure ornament SVG; no real water systems, pressure, physical construction or hazardous advice. Review [source guide](../garden-fountain/README.md), [fixture](../garden-fountain/examples/scenario.json) and [actual selector contract](../garden-fountain/API.md).


## Original-code consumer boundary

Existing declarations describe native selector/fixture shapes, not exported JavaScript runtime APIs. Team Capacity and Registration Ledger retain named-character examples in the source only; the deferred candidate omits those runtimes along with markup/art/examples. Remaining original code requires compatible host DOM and actual installed-runtime checks. The gallery and its fixtures stay source-side. Do not confuse a source iframe with co-located component mounting or a complete code-only app.
