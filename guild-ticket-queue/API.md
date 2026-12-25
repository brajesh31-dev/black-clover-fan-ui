# Guild Ticket Queue: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"value": "Garden visitor", "maxlength": "24"}
- `#priority` — select ; options 0, 1
- `#issue` — button ; declared attributes {}
- `#call` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

- `#summary` (span)
- `#next` (p)
- `#queue` (ol)
- `#status` (p)

## Model and exact expected fixture

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

`#next` should read NEXT · Garden visitor after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional service labels only; not a real priority policy or booking.

Accessibility: Read actual next-ticket text and ordered list. Disabled call and undo reflect current list and history.
