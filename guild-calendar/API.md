# Guild Calendar: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#start` — input time; declared attributes {"type": "time", "value": "09:15"}
- `#duration` — input range; declared attributes {"type": "range", "min": "15", "max": "180", "step": "15", "value": "60"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#schedule` (div)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

`#summary` should read 2 CONFLICTS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). A toy same-day calendar model, not real reservations or timezone scheduling.

Accessibility: Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.
