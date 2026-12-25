# Hourglass Clock: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#duration` — select ; options 10, 20, 30
- `#start` — button ; declared attributes {}
- `#pause` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#upper` (path)
- `#lower` (path)
- `#clock` (p)
- `#status` (p)

## Model and exact expected fixture

Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

`#summary` should read PAUSED / READY after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local illustrative timer only, not a safety, medical or precision timing instrument.

Accessibility: Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion.
