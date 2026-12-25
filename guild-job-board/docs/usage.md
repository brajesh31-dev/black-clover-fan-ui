# Guild Job Board: working usage tutorial

Move fictional peaceful guild errands through waiting, active and completed workflow columns; undo the most recent change.

Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled.

Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Sort books`.
2. Named `Sort books`.

Expected `#summary` = **2/4 COMPLETE**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional errands only, no real staffing or work tracking service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
