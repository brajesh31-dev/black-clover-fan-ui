# Black Clover Fan UI — Guild Grimoire Library

![Original unofficial illustrated guild library cover](art/grimoire-cover.webp)

**25 independently functioning browser controls · 26 original generated fan-inspired illustrations · static local software with no runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/black-clover-fan-ui/) · [Source repository](https://github.com/brajesh31-dev/black-clover-fan-ui)

This unofficial collection is framed as a peaceful guild library: an illustrated peaceful library and guild workroom, fictitious membership records, botanical ornaments, geometric puzzles and creative stationery. The emerald, aged gold, forest ink and warm paper palette evokes a hand-bound reading manuscript without reproducing official frames, logos or dialogue. The original generated illustrations are scene context, not substitutes for interaction. Each component runs independently as native HTML, CSS and JavaScript. The project contains no combat, hazardous instruction, real navigation or real service actions.

The underlying anime property and character names remain with their rights holders. The MIT license covers the original software only, not fan-inspired illustration or underlying IP. Neither this repository nor its package names implies affiliation or endorsement.

## Contents

- [Explore the guild library](#explore-the-guild-library)
- [Run locally and integrate](#run-locally-and-integrate)
- [Installation and distribution editions](#installation-and-distribution-editions)
- [Component catalog](#component-catalog)
- [Architecture and verification](#architecture-and-verification)
- [Accessibility and design](#accessibility-and-design)
- [Security and release boundaries](#security-and-release-boundaries)
- [Original-code consumer boundary](#original-code-consumer-boundary)
- [Developer documentation](#developer-documentation)

## Explore the guild library

![Original illustrated guild workboard scene](guild-job-board/assets/guild-job-board.webp)

Begin with **Guild Job Board**, a small four-errand workflow. Select Sort books to move it from Waiting to Active, and select it again to move it to Complete. The text count rises from one to two of four. Undo restores the prior stage rather than deleting the job. Completed controls are disabled. Reset restores the four sample errands. The local list owns state and the three columns are only its projection. Compare this against Shelf Transfer, which conserves eight tokens while rejecting over-capacity moves, and Knot Lattice, which uses selected abstract edges to calculate odd-degree vertices. These are peaceful, invented workroom and reading exercises, not real tracking.

The five chapters group independent interactions. The gallery supports native category buttons, search text, counts and a same-origin embedded preview. Select a card's Try chapter action to load its real standalone page, or open the standalone link in a separate browser. Every page can be used independently. No cross-component record store or account is required.

Original illustrations frame the live model but never act as input validation. The source is intended for learning local state, native form behavior, selection, arithmetic, constraint handling, SVG geometry, and explicit local export. Numerical examples are fictional model units or decorative arithmetic, not actual travel, nutrition, safety, engineering or financial instructions.

## Run locally and integrate

Clone the public repository or download its source archive. To use executable embedding examples, run a local static server restricted to loopback:

```sh
git clone https://github.com/brajesh31-dev/black-clover-fan-ui.git
cd black-clover-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ and select a chapter. Standalone component HTML can also be opened from disk. Fixture-backed examples need same-origin HTTP to load the local scenario JSON. Press Run sample when Ready appears; it applies native events into the actual component iframe and checks the specified live model. Reload panel before repeating. Each independent component provides a local operating guide, state contract, keyboard review, integration directions, design token inventory, QA check, API selector documentation and troubleshooting case.

## Installation and distribution editions

The illustrated source manifests are private because they contain the complete gallery, all 25 independent controls, original fan-inspired WebP assets and source examples. That complete source is for local/source gallery use, not a redistributable code-only archive.

Historical v0.1.0 used an earlier neutral-geometry/HTML package design. Preserve any historical release/tag and existing package versions; do not relabel them or claim they verify the proposed new format. Verified v0.1.1 is a distinct verified original-code-only scope: reviewed original JS/CSS, audited existing type-only declarations, approved code-focused documentation/license and necessary package metadata; no HTML, art, neutral SVG replacements or examples.

**Team Capacity and Registration Ledger are source-only holds** because the existing runtime embeds named franchise character records. The other 23 controls plus an umbrella passed exact original-code path and provenance review. All 25 remain in the existing source gallery.

Actual public npm staging, login, registry polling and submission remain deferred. All 24 new GitHub Packages v0.1.1 versions are independently verified. Download an exact reviewed release archive and install into a clean separate consumer directory with scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use an exact archive from the [verified distribution inventory](docs/STAGING-INVENTORY.md). For the GitHub umbrella with authorized registry authentication, use:

    npm install @brajesh31-dev/black-clover-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
 See [installation](docs/INSTALLATION.md), [package editions](docs/PACKAGES.md) and [release policy](docs/RELEASE.md).

## Component catalog

Each entry below links the illustration, actual standalone implementation, source-specific state/accessibility guide and executable example. Expected fixture outcomes come from actual source and existing browser assertions; static checks alone do not establish browser passing status. Distribution identities are verified public GitHub Packages v0.1.1 coordinates; eligible chapter guides contain their individual install commands. Two held controls remain source-only.

### Guild operations

#### Guild Job Board

<img src="guild-job-board/assets/guild-job-board.webp" width="225" alt="Original unofficial Guild Job Board guild scene">

Move fictional peaceful guild errands through waiting, active and completed workflow columns; undo the most recent change. Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled. Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns. Expected representative result: **2/4 COMPLETE**. Fictional errands only, no real staffing or work tracking service.

[Standalone](guild-job-board/index.html) · [Complete guide](guild-job-board/README.md) · [Example](guild-job-board/examples/index.html) · [API](guild-job-board/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-guild-job-board@0.1.1` (verified GitHub Packages).

#### Guild Calendar

<img src="guild-calendar/assets/guild-calendar.webp" width="225" alt="Original unofficial Guild Calendar guild scene">

Calculate actual ending time of a fictional meeting and detect overlap against fixed guild appointments. Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day. Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference. Expected representative result: **2 CONFLICTS**. A toy same-day calendar model, not real reservations or timezone scheduling.

[Standalone](guild-calendar/index.html) · [Complete guide](guild-calendar/README.md) · [Example](guild-calendar/examples/index.html) · [API](guild-calendar/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-guild-calendar@0.1.1` (verified GitHub Packages).

#### Team Capacity

<img src="team-capacity/assets/team-capacity.webp" width="225" alt="Original unofficial Team Capacity guild scene">

Assign harmless fictional guild duties to members with weighted workload capacity, rejecting over-allocation and releasing duties. Each of three fictional members has capacity four weighted points. Individual arrays hold selected duty names/weights; total sums actual loads and the assignment refuses any proposed excess. Select duty weight three and assign to the original member. Total becomes 3/12 POINTS. Repeat to reject capacity excess. Release named duty to restore zero; other members remain unchanged. Expected representative result: **3/12 POINTS**. No real staffing, workload safety or resource scheduling.

[Standalone](team-capacity/index.html) · [Complete guide](team-capacity/README.md) · [Example](team-capacity/examples/index.html) · [API](team-capacity/API.md)

**Source-only (held): named character runtime records.**

#### Guild Ticket Queue

<img src="guild-ticket-queue/assets/guild-ticket-queue.webp" width="225" alt="Original unofficial Guild Ticket Queue guild scene">

Issue fictional priority tickets and call the next ticket by priority then arrival time; undo the last call. Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history. Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record. Expected representative result: **NEXT · Garden visitor**. Fictional service labels only; not a real priority policy or booking.

[Standalone](guild-ticket-queue/index.html) · [Complete guide](guild-ticket-queue/README.md) · [Example](guild-ticket-queue/examples/index.html) · [API](guild-ticket-queue/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-guild-ticket-queue@0.1.1` (verified GitHub Packages).

#### Letter Route

<img src="letter-route/assets/letter-route.webp" width="225" alt="Original unofficial Letter Route guild scene">

Find the fewest-hop route between fictional guild desks by breadth-first search, and close a hallway to see an alternate path. Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops. The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route. Expected representative result: **Gate → Garden → Study → Library · 3 hops**. Imaginary tiny graph, not real travel, tactical or navigation advice.

[Standalone](letter-route/index.html) · [Complete guide](letter-route/README.md) · [Example](letter-route/examples/index.html) · [API](letter-route/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-letter-route@0.1.1` (verified GitHub Packages).

### Guild ledger

#### Merit Rank

<img src="merit-rank/assets/merit-rank.webp" width="225" alt="Original unofficial Merit Rank guild scene">

Explore fictional guild membership tiers from model merit points, with actual threshold progress and reversible adjustments. Four threshold pairs start at 0,20,50,80. Current points find the last threshold met; progress is fraction of the current tier interval. Increment/decrement adjusts five points clamped to zero through 100. Set points to 49 and add five to reach 54, moving from Reader to Archivist. Subtract five reverses tier; compare 0 and 100 endpoints. Expected representative result: **Archivist**. Fictional arithmetic tiers only; no official membership or credential.

[Standalone](merit-rank/index.html) · [Complete guide](merit-rank/README.md) · [Example](merit-rank/examples/index.html) · [API](merit-rank/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-merit-rank@0.1.1` (verified GitHub Packages).

#### Shelf Transfer

<img src="shelf-transfer/assets/shelf-transfer.webp" width="225" alt="Original unofficial Shelf Transfer guild scene">

Move decorative indivisible tokens between two fictional shelves with capacity constraints while conserving the total. Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs. Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens. Expected representative result: **West · 3/6**. Toy storage allocation, not real logistics or safe stacking calculations.

[Standalone](shelf-transfer/index.html) · [Complete guide](shelf-transfer/README.md) · [Example](shelf-transfer/examples/index.html) · [API](shelf-transfer/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-shelf-transfer@0.1.1` (verified GitHub Packages).

#### Registration Ledger

<img src="registration-ledger/assets/registration-ledger.webp" width="225" alt="Original unofficial Registration Ledger guild scene">

Register fictional guild readers with normalized unique identifiers, reject duplicates, remove and restore records, and export the ledger. Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate. Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy. Expected representative result: **2 READERS**. Artificial records and local JSON export; do not enter personal identifiers.

[Standalone](registration-ledger/index.html) · [Complete guide](registration-ledger/README.md) · [Example](registration-ledger/examples/index.html) · [API](registration-ledger/API.md)

**Source-only (held): named character runtime records.**

#### Supply Batches

<img src="supply-batches/assets/supply-batches.webp" width="225" alt="Original unofficial Supply Batches guild scene">

Split a fictional shipment into full crates of chosen capacity and a remainder, showing every modeled crate and exact total. Integer token quantity divided by crate capacity yields floor quotient and modulus. Each full crate displays capacity; a final crate appears only when remainder is positive. Initial 26 tokens at capacity eight means three full and two remainder. Set capacity five for five full and one remainder. Select a divisible combination to see no partial crate. Expected representative result: **5 full · 1 remainder**. Toy arithmetic, no actual shipping, weight or storage guidance.

[Standalone](supply-batches/index.html) · [Complete guide](supply-batches/README.md) · [Example](supply-batches/examples/index.html) · [API](supply-batches/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-supply-batches@0.1.1` (verified GitHub Packages).

#### Report Editor

<img src="report-editor/assets/report-editor.webp" width="225" alt="Original unofficial Report Editor guild scene">

Write a fictional guild report with live word and character counts, a model length limit, and a downloadable plain-text report. Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry. Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words. Expected representative result: **3 words · 18/240 characters**. Local plain-text report download only; no persistence or external submission.

[Standalone](report-editor/index.html) · [Complete guide](report-editor/README.md) · [Example](report-editor/examples/index.html) · [API](report-editor/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-report-editor@0.1.1` (verified GitHub Packages).

### Grimoire geometry

#### Rosette Geometry

<img src="rosette-geometry/assets/rosette-geometry.webp" width="225" alt="Original unofficial Rosette Geometry guild scene">

Compose a purely decorative botanical rosette using petals, color and central gap; export a generic original SVG, not any series emblem. An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently. Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry. Expected representative result: **9 DECORATIVE PETALS**. Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction.

[Standalone](rosette-geometry/index.html) · [Complete guide](rosette-geometry/README.md) · [Example](rosette-geometry/examples/index.html) · [API](rosette-geometry/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-rosette-geometry@0.1.1` (verified GitHub Packages).

#### Ink Gradient

<img src="ink-gradient/assets/ink-gradient.webp" width="225" alt="Original unofficial Ink Gradient guild scene">

Generate a sequence of interpolated RGB color swatches between two digital inks, select swatch count, and export a real SVG gradient strip. RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate channels; one-unit differences at floating-point half-rounding ties can prevent exact byte-for-byte reversal. Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps. Expected representative result: **#000000#808080#FFFFFF**. Digital colors only, local SVG export; not pigments or material prescriptions.

[Standalone](ink-gradient/index.html) · [Complete guide](ink-gradient/README.md) · [Example](ink-gradient/examples/index.html) · [API](ink-gradient/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-ink-gradient@0.1.1` (verified GitHub Packages).

#### Diamond Tiles

<img src="diamond-tiles/assets/diamond-tiles.webp" width="225" alt="Original unofficial Diamond Tiles guild scene">

Choose two colored geometric tiles to swap positions, retain the palette counts and undo the most recent swap. Nine tile values initially repeat Emerald, Gold, Ivory three times. First click stores selection, second swaps two positions if distinct. Snapshots preserve old permutation and undo restores it. Select Tile 1 Emerald: summary requests second tile. Choose Tile 2 Gold and read new tile labels. Counts remain three each. Undo restores both positions and clears selection. Expected representative result: **SELECT SECOND TILE**. A local decorative permutation exercise, no real inventory or value assignment.

[Standalone](diamond-tiles/index.html) · [Complete guide](diamond-tiles/README.md) · [Example](diamond-tiles/examples/index.html) · [API](diamond-tiles/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-diamond-tiles@0.1.1` (verified GitHub Packages).

#### Knot Lattice

<img src="knot-lattice/assets/knot-lattice.webp" width="225" alt="Original unofficial Knot Lattice guild scene">

Select edges between decorative lattice points and calculate the graph degree at each vertex; highlight nodes with odd degree. Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately. Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph. Expected representative result: **Odd degree: B, C**. An abstract decorative graph, not a real route or physical lattice model.

[Standalone](knot-lattice/index.html) · [Complete guide](knot-lattice/README.md) · [Example](knot-lattice/examples/index.html) · [API](knot-lattice/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-knot-lattice@0.1.1` (verified GitHub Packages).

#### Spiral Page

<img src="spiral-page/assets/spiral-page.webp" width="225" alt="Original unofficial Spiral Page guild scene">

Draw an illustrative Archimedean spiral using turn count and radial extent; export the exact geometric path SVG. The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors. Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image. Expected representative result: **5 TURNS**. Decorative geometry only, not manufacturing, real scale, or occult instructions.

[Standalone](spiral-page/index.html) · [Complete guide](spiral-page/README.md) · [Example](spiral-page/examples/index.html) · [API](spiral-page/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-spiral-page@0.1.1` (verified GitHub Packages).

#### Garden Fountain

<img src="garden-fountain/assets/garden-fountain.webp" width="225" alt="Original unofficial Garden Fountain guild scene">

Create purely decorative fountain arcs in a mathematical SVG model, varying the number and height of symmetric curves and exporting the layout. For each chosen pair index and direction, the program constructs a quadratic decorative curve from center to symmetric endpoint. Height controls control-point elevation; summary is twice pair count. Set five pairs for ten model arcs. Change height to 130; curve path coordinates update while count stays ten. Export captures actual vector geometry. Expected representative result: **10 MODEL ARCS**. Pure ornament SVG; no real water systems, pressure, physical construction or hazardous advice.

[Standalone](garden-fountain/index.html) · [Complete guide](garden-fountain/README.md) · [Example](garden-fountain/examples/index.html) · [API](garden-fountain/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-garden-fountain@0.1.1` (verified GitHub Packages).

### Library desk

#### Reading Estimate

<img src="reading-estimate/assets/reading-estimate.webp" width="225" alt="Original unofficial Reading Estimate guild scene">

Calculate a fictional grimoire reading estimate from pages and a chosen model pages-per-hour rate; compare total and remaining time. Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total. Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values. Expected representative result: **1.00 model hours left · 2.00 total**. Educational estimate, no actual reading performance prediction.

[Standalone](reading-estimate/index.html) · [Complete guide](reading-estimate/README.md) · [Example](reading-estimate/examples/index.html) · [API](reading-estimate/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-reading-estimate@0.1.1` (verified GitHub Packages).

#### Scroll Catalog

<img src="scroll-catalog/assets/scroll-catalog.webp" width="225" alt="Original unofficial Scroll Catalog guild scene">

Search and filter a fictional collection of scrolls, sort by page count or title, and open a record to read its metadata. Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list. Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt. Expected representative result: **Garden record · East shelf · 21 pages**. Fictional archive, not real catalog or lending service.

[Standalone](scroll-catalog/index.html) · [Complete guide](scroll-catalog/README.md) · [Example](scroll-catalog/examples/index.html) · [API](scroll-catalog/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-scroll-catalog@0.1.1` (verified GitHub Packages).

#### Page Margins

<img src="page-margins/assets/page-margins.webp" width="225" alt="Original unofficial Page Margins guild scene">

Adjust modeled page size, aspect ratio and border margin to calculate printable area with exact dimensions. Width and ratio compute height. Margin bounds to half each dimension and inner width/height are nonnegative. Scaled SVG projects both rectangles and area is exact model product. Set width 200, ratio one and margin fifteen. Inner measures 170 by 170, area 28900. Increase margin as allowed and inspect remaining area. Expected representative result: **170.0 × 170.0 · 28900.0 model square units**. Model geometry, not actual printing tolerances or physical safety calculations.

[Standalone](page-margins/index.html) · [Complete guide](page-margins/README.md) · [Example](page-margins/examples/index.html) · [API](page-margins/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-page-margins@0.1.1` (verified GitHub Packages).

#### Bookmark Print

<img src="bookmark-print/assets/bookmark-print.webp" width="225" alt="Original unofficial Bookmark Print guild scene">

Create a decorative bookmark with personalized initial, border motif and ribbon color; export a printable standalone SVG. Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes. Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text. Expected representative result: **YN**. Local generic SVG bookmark, no official logo or character imagery.

[Standalone](bookmark-print/index.html) · [Complete guide](bookmark-print/README.md) · [Example](bookmark-print/examples/index.html) · [API](bookmark-print/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-bookmark-print@0.1.1` (verified GitHub Packages).

#### Friendly Cipher

<img src="friendly-cipher/assets/friendly-cipher.webp" width="225" alt="Original unofficial Friendly Cipher guild scene">

Encode and decode harmless fictional friendly notes using a toy Caesar shift; preserve case and punctuation, and export the result. Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode. The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched. Expected representative result: **Meet at the library.**. Intentionally weak classroom toy; never use it to protect sensitive information.

[Standalone](friendly-cipher/index.html) · [Complete guide](friendly-cipher/README.md) · [Example](friendly-cipher/examples/index.html) · [API](friendly-cipher/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-friendly-cipher@0.1.1` (verified GitHub Packages).

### Puzzle salon

#### Sliding Table

<img src="sliding-table/assets/sliding-table.webp" width="225" alt="Original unofficial Sliding Table guild scene">

Slide adjacent numbered tiles into the empty space of a solvable sample puzzle; detect solved order and undo legal moves. A fixed solvable 3×3 board has blank value zero and numbered values one through eight. Manhattan distance of one from blank permits movement. Full snapshots support undo and solved state disables additional moves. Choose adjacent Tile 7 then Tile 8 to solve; result becomes Solved! Undo returns one move earlier. Tile 1 is initially disabled because nonadjacent. Expected representative result: **Solved!**. Local deterministic number puzzle only.

[Standalone](sliding-table/index.html) · [Complete guide](sliding-table/README.md) · [Example](sliding-table/examples/index.html) · [API](sliding-table/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-sliding-table@0.1.1` (verified GitHub Packages).

#### Constellation Sequence

<img src="constellation-sequence/assets/constellation-sequence.webp" width="225" alt="Original unofficial Constellation Sequence guild scene">

Study a fixed sequence of fictional star symbols, hide it, and reproduce the order with immediate progress and mismatch feedback. A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state. Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items. Expected representative result: **Sequence complete!**. A fixed memory exercise, not random prediction or real star catalog.

[Standalone](constellation-sequence/index.html) · [Complete guide](constellation-sequence/README.md) · [Example](constellation-sequence/examples/index.html) · [API](constellation-sequence/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-constellation-sequence@0.1.1` (verified GitHub Packages).

#### Dice Distribution

<img src="dice-distribution/assets/dice-distribution.webp" width="225" alt="Original unofficial Dice Distribution guild scene">

Enumerate the theoretical sum distribution for two model numbered dice of chosen side counts, with exact combinations and SVG-like bars; no gambling. Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency. Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved. Expected representative result: **12 equally likely model combinations**. Pure combinatorics demonstration, no gambling, odds advice or wagering.

[Standalone](dice-distribution/index.html) · [Complete guide](dice-distribution/README.md) · [Example](dice-distribution/examples/index.html) · [API](dice-distribution/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-dice-distribution@0.1.1` (verified GitHub Packages).

#### Hourglass Clock

<img src="hourglass-clock/assets/hourglass-clock.webp" width="225" alt="Original unofficial Hourglass Clock guild scene">

Run a local countdown with a live hourglass fill model, pause/resume and reset; no real timing or safety dependence. Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running. Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals. Expected representative result: **PAUSED / READY**. Local illustrative timer only, not a safety, medical or precision timing instrument.

[Standalone](hourglass-clock/index.html) · [Complete guide](hourglass-clock/README.md) · [Example](hourglass-clock/examples/index.html) · [API](hourglass-clock/API.md)

Verified GitHub preview: `@brajesh31-dev/clover-hourglass-clock@0.1.1` (verified GitHub Packages).

## Architecture and verification

Each component folder retains the original standalone HTML, stylesheet, script and illustration bytes. The script uses a local closure and the companion DOM, so the component itself is not a global framework API. The machine-readable catalog lists entrypoints, assets, packages, scenarios and tests. The new independent contracts capture source-declared control attributes and output selectors. New example fixtures specify concrete actions and exact expected text. Original browser tests and original runtime code remain unchanged.

For integration, retain relative paths and use a separate iframe:

```html
<iframe src="guild-job-board/index.html" title="Guild job board demonstration"></iframe>
```

The gallery adjusts its actual preview height. An embedded instance is independent of other component documents. Do not inject multiple standalone scripts into one host DOM, because the IDs in each panel are intentionally local.

Verification commands are designed for the locked development runtime:

```sh
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to its installed module path if required
npm test
npm run test:docs
npm run test:security
npm run test:browser
npm run test:examples
npm run test:pack
```

The original actual browser suite tests 25 controls and gallery at 930, 390 and 320 CSS pixels. The independent example suite checks each real iframe at all three widths, including reduced motion. Static contracts and local package installation exercise file integrity, not runtime browser behavior. The historical neutral edition and Pages artifact have independent browser checks; neither establishes the proposed strict candidate. If the locked browser cannot install or start, record this as a blocker; do not assume static assertions prove behavior or report browser tests as passed.

## Accessibility and design

Use native labels and visible focus rings. Textual status, counts, validation and disabled states must agree with the model; an illustration or color alone is not sufficient. At narrow widths inspect actual scroll width and image decode, including reduced-motion preference. Dynamic row or grid redraw can replace focused nodes; review those cases independently. The per-panel accessibility guides describe actual native controls, not a universal conformance claim. Native button names, numeric summaries and disabled states provide reviewable cues; no full accessibility certification is claimed.

## Security and release boundaries

All production components are dependency-free and local. They do not send data externally, make payments, open real locks, create real navigation information or perform actual event booking. Some provide explicit offline JSON or decorative SVG downloads. Never enter private data. Preserve the software-only license and source-versus-original-code-only archive boundary. The old neutral-art/HTML v0.1.0 and verified v0.1.1 are different editions.

The development-only browser runtime is integrity-locked; an advisory audit must be run against current data before release. No current audit result is claimed by local documentation. Retain automated security alerts, legitimate security update proposals and private vulnerability reporting wherever available. The repository preference for a maintained main history is not a reason to weaken protections. The scheduled read-only audit complements, not replaces, real security remediation.

The historical source/neutral/built-artifact verification corresponds to the prior archive format. New original-code-only candidates need exact source and installed artifact checks; do not dispatch historical staging/publisher scripts as v0.1.1 proof. Pages deployment, local archive evidence and registry publication are separate. The candidate excludes HTML, source/neutral artwork, examples and named-character runtime data. Actual npm staging, submission and new publication remain deferred; visibility and billing are not inferred. Official anime IP remains excluded.

## Original-code consumer boundary

The native component scripts are document-level IIFEs. The audited existing type declarations describe fixture, control and output selectors, not JavaScript runtime exports, a custom element factory, or an invented event-detail API. Preserve required native markup and unique IDs; executing two copies in one document is not supported by the existing source. The gallery's selected iframe or direct standalone document is the reliable current isolation pattern. Source controls remain independent: capacity assignment does not update registration or calendar, and scroll catalog search does not modify shelf transfer.

```mermaid
flowchart LR
  A[Gallery search and chapter filters] --> B[Selected local iframe]
  A --> C[Standalone document]
  B --> D[Native form actions]
  C --> D
  D --> E[Independent fictional model]
  E --> F[Text, card state or local geometry]
  E --> G[Authored offline download]
  H[Existing source artwork] --> B
```

The verified v0.1.1 artifact is not a runnable illustrated page. Integrating hosts must supply compatible native markup and original or appropriately licensed art. In the verified installed-package tests, load the actual installed JS/CSS paths and verify response bytes against approved source. Source HTML/art can be supplied as separate local test fixtures without becoming package contents; the test must fail on source-runtime fallback. Preserve existing typed declarations exactly when included, rather than inventing programmatic APIs. All example actions remain peaceful fictional models: the dice exercise describes abstract probability, not gambling; letter routes are invented graph relationships, not real navigation; toy cipher is reversible educational letter transformation, not protection.

## Developer documentation

- [Design handbook](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Theme customization](docs/THEME.md)
- [Architecture](docs/ARCHITECTURE.md) · [Examples](docs/EXAMPLES.md) · [Archive tutorial](docs/TUTORIAL_ARCHIVE.md) · [Geometry models](docs/TUTORIAL_GEOMETRY.md)
- [Installation](docs/INSTALLATION.md) · [Package editions](docs/PACKAGES.md) · [Testing](docs/TESTING.md) · [Performance](docs/PERFORMANCE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Privacy](docs/PRIVACY.md) · [Threat model](docs/THREAT_MODEL.md) · [Security](SECURITY.md) · [Dependency policy](docs/DEPENDENCIES.md)
- [Release](docs/RELEASE.md) · [Maintenance](docs/MAINTAINERS.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) · [Notice](NOTICE.md)

## Original-code archive preparation

The 23 independently eligible original JS/CSS runtimes and existing type-only declarations passed exact source audit. Registration Ledger and Team Capacity remain in the illustrated source gallery, excluded from new code-only distribution due to character references. Across three destination scopes, all 72 archives installed offline with 414 exact installed original source/type byte matches and 624 export resolutions. See [package scope](docs/PACKAGES.md), [release procedure](docs/RELEASE.md) and [source audit](tools/source-audit.json). Public npm submissions remain deferred; the historical v0.1.0 edition remains unchanged.

## Verified v0.1.1 distribution

The [distribution inventory](docs/STAGING-INVENTORY.md) records 24 public GitHub Package versions, 24 named releases, 72 matching release attachments, and 48 offline-ready public npm scope archives not submitted. All 26 earlier v0.1.0 versions and the historical umbrella release remain intact. All 51 live canonical URLs passed.
