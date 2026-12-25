# Constellation Sequence: design and responsive state

The fictional guild library uses emerald ink, aged gold ornament, deep forest and cream paper. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#203830`
- `--jade`: `#536e4f`
- `--paper`: `#eee6cf`
- `--cream`: `#fff9ea`
- `--red`: `#42684e`
- `--gold`: `#b79b53`

### Local model and visual caveat

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
