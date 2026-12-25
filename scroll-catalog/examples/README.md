# Scroll Catalog: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#shelf` with value `East`.
2. Value `#order` with value `pages`.
3. Named `Garden record`.

Expected: Garden record · East shelf · 21 pages at `#detail`. Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

Named dynamic buttons are keyboard activatable; detail text conveys selected record. Filter changes replace buttons. Fictional archive, not real catalog or lending service. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
