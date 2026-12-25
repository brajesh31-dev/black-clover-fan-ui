# Hourglass Clock: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#duration` with value `20`.
2. Click `#start`.
3. Click `#pause`.

Expected: PAUSED / READY at `#summary`. Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion. Local illustrative timer only, not a safety, medical or precision timing instrument. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
