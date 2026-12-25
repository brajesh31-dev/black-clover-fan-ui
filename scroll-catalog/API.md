# Scroll Catalog: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#query` — input search; declared attributes {"type": "search"}
- `#shelf` — select ; options All, East, West
- `#order` — select ; options title, pages
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#scrolls` (div)
- `#detail` (p)
- `#status` (p)

## Model and exact expected fixture

Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list.

Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

`#detail` should read Garden record · East shelf · 21 pages after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional archive, not real catalog or lending service.

Accessibility: Named dynamic buttons are keyboard activatable; detail text conveys selected record. Filter changes replace buttons.
