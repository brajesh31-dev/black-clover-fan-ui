# Guild Ticket Queue: working usage tutorial

Issue fictional priority tickets and call the next ticket by priority then arrival time; undo the last call.

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#priority` with value `1`.
2. Click `#issue`.

Expected `#next` = **NEXT · Garden visitor**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional service labels only; not a real priority policy or booking.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
