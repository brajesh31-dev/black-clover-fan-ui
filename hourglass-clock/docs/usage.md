# Hourglass Clock: working usage tutorial

Run a local countdown with a live hourglass fill model, pause/resume and reset; no real timing or safety dependence.

Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#duration` with value `20`.
2. Click `#start`.
3. Click `#pause`.

Expected `#summary` = **PAUSED / READY**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local illustrative timer only, not a safety, medical or precision timing instrument.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
