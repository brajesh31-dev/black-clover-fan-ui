# Registration Ledger: design and responsive state

The fictional guild library uses emerald ink, aged gold ornament, deep forest and cream paper. The original illustration supplies peaceful scene context; the live model is separate in the original illustrated source. Historical v0.1.0 neutral-package records remain unchanged. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#203830`
- `--jade`: `#7f694c`
- `--paper`: `#eee6cf`
- `--cream`: `#fff9ea`
- `--red`: `#42684e`
- `--gold`: `#b79b53`

### Local model and visual caveat

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. This chapter is held source-only for the new v0.1.1 distribution; preserve its original data and artwork.
