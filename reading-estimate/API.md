# Reading Estimate: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pages` — input range; declared attributes {"type": "range", "min": "20", "max": "240", "step": "10", "value": "120"}
- `#done` — input range; declared attributes {"type": "range", "min": "0", "max": "120", "value": "30"}
- `#rate` — input range; declared attributes {"type": "range", "min": "5", "max": "60", "step": "5", "value": "30"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#progress` (div)
- `#page-label` (p)
- `#estimate` (p)
- `#status` (p)

## Model and exact expected fixture

Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total.

Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

`#estimate` should read 1.00 model hours left · 2.00 total after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Educational estimate, no actual reading performance prediction.

Accessibility: Read actual progress, count and numeric model estimate; do not rely on progress bar only.
