# Supply Batches: working usage tutorial

Split a fictional shipment into full crates of chosen capacity and a remainder, showing every modeled crate and exact total.

Integer token quantity divided by crate capacity yields floor quotient and modulus. Each full crate displays capacity; a final crate appears only when remainder is positive.

Initial 26 tokens at capacity eight means three full and two remainder. Set capacity five for five full and one remainder. Select a divisible combination to see no partial crate.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#capacity` with value `5`.

Expected `#result` = **5 full · 1 remainder**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Toy arithmetic, no actual shipping, weight or storage guidance.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
