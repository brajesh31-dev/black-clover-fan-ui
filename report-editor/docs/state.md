# Report Editor: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#count` and value 3 words · 18/240 characters.

Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#title` — input ; declared attributes {"maxlength": "50", "value": "Library report"}
- `#body` — textarea ; declared attributes {"maxlength": "240"}
- `#save` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#heading` (h2)
- `#preview` (p)
- `#count` (p)
- `#status` (p)

Local plain-text report download only; no persistence or external submission. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
