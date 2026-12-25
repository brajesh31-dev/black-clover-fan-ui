# Dice Distribution: design and responsive state

The fictional guild library uses emerald ink, aged gold ornament, deep forest and cream paper. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#203830`
- `--jade`: `#7f694c`
- `--paper`: `#eee6cf`
- `--cream`: `#fff9ea`
- `--red`: `#42684e`
- `--gold`: `#b79b53`

### Local model and visual caveat

Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency.

The count and per-sum labels report exact frequencies without needing bar length. Range inputs are native.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
