# Hourglass Clock: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **PAUSED / READY** after the actions below.

1. Value `#duration` with value `20`.
2. Click `#start`.
3. Click `#pause`.

### Additional manual boundary case

Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
