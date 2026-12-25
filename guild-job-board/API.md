# Guild Job Board: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#board` (div)
- `#status` (p)

## Model and exact expected fixture

Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled.

Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns.

`#summary` should read 2/4 COMPLETE after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional errands only, no real staffing or work tracking service.

Accessibility: Named dynamic buttons are native and disabled at completion. Check focus after columns redraw and read the explicit complete count.
