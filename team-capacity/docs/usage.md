# Team Capacity: working usage tutorial

Assign harmless fictional guild duties to members with weighted workload capacity, rejecting over-allocation and releasing duties.

Each of three fictional members has capacity four weighted points. Individual arrays hold selected duty names/weights; total sums actual loads and the assignment refuses any proposed excess.

Select duty weight three and assign to the original member. Total becomes 3/12 POINTS. Repeat to reject capacity excess. Release named duty to restore zero; other members remain unchanged.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#duty` with value `3`.
2. Click `#assign`.

Expected `#summary` = **3/12 POINTS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No real staffing, workload safety or resource scheduling.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
