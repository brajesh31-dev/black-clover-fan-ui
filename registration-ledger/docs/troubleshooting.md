# Registration Ledger: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

The expected independent fixture result is 2 READERS; inspect `#summary` after native events. Model: Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of existing component WebP and actual scroll width. This chapter is held source-only for v0.1.1. Do not remove labels, disabled states or focus outlines just to fit a layout. Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.

**Local export limit:** Artificial records and local JSON export; do not enter personal identifiers. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Code normalization is trim + uppercase; accepts one or more A–Z/digits/hyphens (not a real identity or credential validator). Names need only nonempty and may repeat. Undo examines last removed record; if a newly added matching code conflicts, it leaves the undo stack intact and reports refusal rather than discarding history. Allowed restore appends to end, not original row position. JSON export preserves current array order with name/code, two-space indent/trailing newline. Avoid real personal identifiers.
