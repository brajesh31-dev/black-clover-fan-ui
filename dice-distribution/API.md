# Dice Distribution: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "6"}
- `#b` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "6"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#bars` (div)
- `#total` (p)
- `#status` (p)

## Model and exact expected fixture

Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency.

Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved.

`#total` should read 12 equally likely model combinations after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Pure combinatorics demonstration, no gambling, odds advice or wagering.

Accessibility: The count and per-sum labels report exact frequencies without needing bar length. Range inputs are native.
