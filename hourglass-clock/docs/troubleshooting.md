# Hourglass Clock: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

The expected independent fixture result is PAUSED / READY; inspect `#summary` after native events. Model: Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.1.1 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion.

**Local export limit:** Local illustrative timer only, not a safety, medical or precision timing instrument. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
