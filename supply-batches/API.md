# Supply Batches: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#units` — input range; declared attributes {"type": "range", "min": "0", "max": "48", "value": "26"}
- `#capacity` — input range; declared attributes {"type": "range", "min": "3", "max": "12", "value": "8"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#crates` (div)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Integer token quantity divided by crate capacity yields floor quotient and modulus. Each full crate displays capacity; a final crate appears only when remainder is positive.

Initial 26 tokens at capacity eight means three full and two remainder. Set capacity five for five full and one remainder. Select a divisible combination to see no partial crate.

`#result` should read 5 full · 1 remainder after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Toy arithmetic, no actual shipping, weight or storage guidance.

Accessibility: Output text describes quotient and remainder regardless of illustrated crate shapes. Native ranges show values.
