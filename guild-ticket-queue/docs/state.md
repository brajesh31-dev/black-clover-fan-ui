# Guild Ticket Queue: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#next` and value NEXT · Garden visitor.

Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#name` — input ; declared attributes {"value": "Garden visitor", "maxlength": "24"}
- `#priority` — select ; options 0, 1
- `#issue` — button ; declared attributes {}
- `#call` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#next` (p)
- `#queue` (ol)
- `#status` (p)

Fictional service labels only; not a real priority policy or booking. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
