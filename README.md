# Black Clover – Unofficial Fan UI

25 independent functional guild ledger, geometry and puzzle instruments. Inspired by Black Clover Season 2, on the top ten of [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not combat, gambling, survival or medical advice.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Guild Job Board](guild-job-board/): Move fictional peaceful guild errands through waiting, active and completed workflow columns; undo the most recent change.
- [Guild Calendar](guild-calendar/): Calculate actual ending time of a fictional meeting and detect overlap against fixed guild appointments.
- [Team Capacity](team-capacity/): Assign harmless fictional guild duties to members with weighted workload capacity, rejecting over-allocation and releasing duties.
- [Guild Ticket Queue](guild-ticket-queue/): Issue fictional priority tickets and call the next ticket by priority then arrival time; undo the last call.
- [Letter Route](letter-route/): Find the fewest-hop route between fictional guild desks by breadth-first search, and close a hallway to see an alternate path.
- [Merit Rank](merit-rank/): Explore fictional guild membership tiers from model merit points, with actual threshold progress and reversible adjustments.
- [Shelf Transfer](shelf-transfer/): Move decorative indivisible tokens between two fictional shelves with capacity constraints while conserving the total.
- [Registration Ledger](registration-ledger/): Register fictional guild readers with normalized unique identifiers, reject duplicates, remove and restore records, and export the ledger.
- [Supply Batches](supply-batches/): Split a fictional shipment into full crates of chosen capacity and a remainder, showing every modeled crate and exact total.
- [Report Editor](report-editor/): Write a fictional guild report with live word and character counts, a model length limit, and a downloadable plain-text report.
- [Rosette Geometry](rosette-geometry/): Compose a purely decorative botanical rosette using petals, color and central gap; export a generic original SVG, not any series emblem.
- [Ink Gradient](ink-gradient/): Generate a sequence of interpolated RGB color swatches between two digital inks, select swatch count, and export a real SVG gradient strip.
- [Diamond Tiles](diamond-tiles/): Choose two colored geometric tiles to swap positions, retain the palette counts and undo the most recent swap.
- [Knot Lattice](knot-lattice/): Select edges between decorative lattice points and calculate the graph degree at each vertex; highlight nodes with odd degree.
- [Spiral Page](spiral-page/): Draw an illustrative Archimedean spiral using turn count and radial extent; export the exact geometric path SVG.
- [Reading Estimate](reading-estimate/): Calculate a fictional grimoire reading estimate from pages and a chosen model pages-per-hour rate; compare total and remaining time.
- [Scroll Catalog](scroll-catalog/): Search and filter a fictional collection of scrolls, sort by page count or title, and open a record to read its metadata.
- [Page Margins](page-margins/): Adjust modeled page size, aspect ratio and border margin to calculate printable area with exact dimensions.
- [Bookmark Print](bookmark-print/): Create a decorative bookmark with personalized initial, border motif and ribbon color; export a printable standalone SVG.
- [Friendly Cipher](friendly-cipher/): Encode and decode harmless fictional friendly notes using a toy Caesar shift; preserve case and punctuation, and export the result.
- [Sliding Table](sliding-table/): Slide adjacent numbered tiles into the empty space of a solvable sample puzzle; detect solved order and undo legal moves.
- [Constellation Sequence](constellation-sequence/): Study a fixed sequence of fictional star symbols, hide it, and reproduce the order with immediate progress and mismatch feedback.
- [Dice Distribution](dice-distribution/): Enumerate the theoretical sum distribution for two model numbered dice of chosen side counts, with exact combinations and SVG-like bars; no gambling.
- [Hourglass Clock](hourglass-clock/): Run a local countdown with a live hourglass fill model, pause/resume and reset; no real timing or safety dependence.
- [Garden Fountain](garden-fountain/): Create purely decorative fountain arcs in a mathematical SVG model, varying the number and height of symmetric curves and exporting the layout.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
