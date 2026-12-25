# Guild Calendar: working usage tutorial

Calculate actual ending time of a fictional meeting and detect overlap against fixed guild appointments.

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#duration` with value `120`.

Expected `#summary` = **2 CONFLICTS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. A toy same-day calendar model, not real reservations or timezone scheduling.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
