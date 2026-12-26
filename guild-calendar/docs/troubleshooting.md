# Guild Calendar: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

The expected independent fixture result is 2 CONFLICTS; inspect `#summary` after native events. Model: Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. The separate v0.1.1 software-only preview omits HTML and artwork, including neutral SVG images; test compatible consumer-provided markup, native controls and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.

**Local export limit:** A toy same-day calendar model, not real reservations or timezone scheduling. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** An empty native start time returns early, leaving previous result, card hit flags and summary visible without an invalid marker. Reset restores 09:15 and 60 minutes; otherwise choose a valid time to recalculate. Cross-midnight output wraps the displayed end only; it does not evaluate bookings on a following day. Strict overlap excludes touching boundaries.
