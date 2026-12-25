# Scroll Catalog: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#detail` → **Garden record · East shelf · 21 pages** after the actions below.

1. Value `#shelf` with value `East`.
2. Value `#order` with value `pages`.
3. Named `Garden record`.

### Additional manual boundary case

Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Named dynamic buttons are keyboard activatable; detail text conveys selected record. Filter changes replace buttons.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
