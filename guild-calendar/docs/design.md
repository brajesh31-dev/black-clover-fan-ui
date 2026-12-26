# Guild Calendar: design and responsive state

The fictional guild library uses emerald ink, aged gold ornament, deep forest and cream paper. The original illustration supplies peaceful scene context; the live model is separate in the original illustrated source. Historical v0.1.0 neutral-package records remain unchanged. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#203830`
- `--jade`: `#536e4f`
- `--paper`: `#eee6cf`
- `--cream`: `#fff9ea`
- `--red`: `#42684e`
- `--gold`: `#b79b53`

### Local model and visual caveat

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. The separate proposed v0.1.1 preview contains exact original JS/CSS and vetted type declarations, with no HTML or art, including no neutral SVG replacements. Use compatible authorized consumer markup, not recreated fan illustration.
