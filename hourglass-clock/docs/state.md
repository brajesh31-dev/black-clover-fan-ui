# Hourglass Clock: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value PAUSED / READY.

Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

An original setInterval(tick,50) starts once at script initialization and continues even when paused/ready/completed; display time itself only advances while deadline non-null. It does not play a sound or send notification. After completion Start is disabled; Reset or changing duration restores full selected time. Duration changes reset countdown rather than preserving elapsed fraction. Background throttling may postpone UI frames, deadline calculation catches up on next tick; not a guaranteed alarm or safety-critical timer.

### Input targets

- `#duration` — select ; options 10, 20, 30
- `#start` — button ; declared attributes {}
- `#pause` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#upper` (path)
- `#lower` (path)
- `#clock` (p)
- `#status` (p)

Local illustrative timer only, not a safety, medical or precision timing instrument. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
