# Scroll Catalog: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#detail` and value Garden record · East shelf · 21 pages.

Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Search is case-insensitive literal substring of title only; it does not trim query whitespace or search page counts/shelf text. Filtering or sorting rebuilds scroll buttons and does not clear #detail; previously selected detail can remain displayed even when its title is filtered out. Clear explicitly restores detail prompt and source defaults. The selected detail is not necessarily the current filtered result.

### Input targets

- `#query` — input search; declared attributes {"type": "search"}
- `#shelf` — select ; options All, East, West
- `#order` — select ; options title, pages
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#scrolls` (div)
- `#detail` (p)
- `#status` (p)

Fictional archive, not real catalog or lending service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
