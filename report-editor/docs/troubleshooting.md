# Report Editor: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

The expected independent fixture result is 3 words · 18/240 characters; inspect `#count` after native events. Model: Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. The separate v0.1.1 software-only preview omits HTML and artwork, including neutral SVG images; test compatible consumer-provided markup, native controls and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.

**Local export limit:** Local plain-text report download only; no persistence or external submission. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Word count splits trimmed nonempty body on whitespace; character count is JS UTF-16 length (not graphemes), with maxlength240 on native user input. Clear affects only body. Export writes actual title + newline + body to guild-report.txt as plain text; the helper adds no further trailing newline. No real log submission or storage.
