# Merit Rank: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#points` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "27"}
- `#add` — button ; declared attributes {}
- `#sub` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#badge` (div)
- `#bar` (i)
- `#statusline` (p)
- `#status` (p)

## Model and exact expected fixture

Four threshold pairs start at 0,20,50,80. Current points find the last threshold met; progress is fraction of the current tier interval. Increment/decrement adjusts five points clamped to zero through 100.

Set points to 49 and add five to reach 54, moving from Reader to Archivist. Subtract five reverses tier; compare 0 and 100 endpoints.

`#badge` should read Archivist after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional arithmetic tiers only; no official membership or credential.

Accessibility: Text badge, point line and percentage reveal state independently of progress bar.
