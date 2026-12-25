# Reading Estimate: working usage tutorial

Calculate a fictional grimoire reading estimate from pages and a chosen model pages-per-hour rate; compare total and remaining time.

Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total.

Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#done` with value `60`.
2. Value `#rate` with value `60`.

Expected `#estimate` = **1.00 model hours left · 2.00 total**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Educational estimate, no actual reading performance prediction.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
