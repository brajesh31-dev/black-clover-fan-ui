# Team Capacity: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#member` — select ; options Asta, Yuno, Noelle
- `#duty` — select ; options 1, 2, 3
- `#assign` — button ; declared attributes {}

- `#summary` (span)
- `#members` (div)
- `#status` (p)

## Model and exact expected fixture

Each of three fictional members has capacity four weighted points. Individual arrays hold selected duty names/weights; total sums actual loads and the assignment refuses any proposed excess.

Select duty weight three and assign to the original member. Total becomes 3/12 POINTS. Repeat to reject capacity excess. Release named duty to restore zero; other members remain unchanged.

`#summary` should read 3/12 POINTS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No real staffing, workload safety or resource scheduling.

Accessibility: The member heading gives numeric load, and a status explains rejection. Dynamic release buttons identify member and current list index.
