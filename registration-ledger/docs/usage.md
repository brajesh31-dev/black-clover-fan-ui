# Registration Ledger: working usage tutorial

Register fictional guild readers with normalized unique identifiers, reject duplicates, remove and restore records, and export the ledger.

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.

Expected `#summary` = **2 READERS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Artificial records and local JSON export; do not enter personal identifiers.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
