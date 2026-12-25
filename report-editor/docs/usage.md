# Report Editor: working usage tutorial

Write a fictional guild report with live word and character counts, a model length limit, and a downloadable plain-text report.

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#body` with value `Three little words`.

Expected `#count` = **3 words · 18/240 characters**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local plain-text report download only; no persistence or external submission.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
