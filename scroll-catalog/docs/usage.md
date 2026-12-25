# Scroll Catalog: working usage tutorial

Search and filter a fictional collection of scrolls, sort by page count or title, and open a record to read its metadata.

Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list.

Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#shelf` with value `East`.
2. Value `#order` with value `pages`.
3. Named `Garden record`.

Expected `#detail` = **Garden record · East shelf · 21 pages**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional archive, not real catalog or lending service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
