# Merit Rank: working usage tutorial

Explore fictional guild membership tiers from model merit points, with actual threshold progress and reversible adjustments.

Four threshold pairs start at 0,20,50,80. Current points find the last threshold met; progress is fraction of the current tier interval. Increment/decrement adjusts five points clamped to zero through 100.

Set points to 49 and add five to reach 54, moving from Reader to Archivist. Subtract five reverses tier; compare 0 and 100 endpoints.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#points` with value `49`.
2. Click `#add`.

Expected `#badge` = **Archivist**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional arithmetic tiers only; no official membership or credential.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
