# Friendly Cipher: working usage tutorial

Encode and decode harmless fictional friendly notes using a toy Caesar shift; preserve case and punctuation, and export the result.

Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode.

The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#reverse`.

Expected `#output` = **Meet at the library.**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Intentionally weak classroom toy; never use it to protect sensitive information.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
