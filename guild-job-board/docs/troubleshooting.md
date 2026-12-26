# Guild Job Board: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns.

The expected independent fixture result is 2/4 COMPLETE; inspect `#summary` after native events. Model: Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. The separate v0.1.1 software-only preview omits HTML and artwork, including neutral SVG images; test compatible consumer-provided markup, native controls and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Named dynamic buttons are native and disabled at completion. Check focus after columns redraw and read the explicit complete count.

**Local export limit:** Fictional errands only, no real staffing or work tracking service. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** The four completion stages are integer states 0/1/2; completed native buttons are disabled. Reset restores original job records and clears the entire undo history (not an undoable edit). Redraw replaces job buttons and can remove focus; verify current column rather than stale node references.
