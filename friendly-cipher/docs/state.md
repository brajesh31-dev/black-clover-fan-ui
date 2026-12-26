# Friendly Cipher: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#output` and value Meet at the library..

The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The original panel is a toy reversible ASCII-letter transformation, not secure encryption, authentication, anonymity or covert communication. Reverse changes the actual input to current output and flips mode; it does not store history or export the pre-reversal state. Output length is JavaScript string length. Existing save requests current toy output text; no encoded or decoded message was created by this documentation review. Use neutral fictional examples only.

### Input targets

- `#input` — textarea ; declared attributes {"maxlength": "180"}
- `#shift` — input range; declared attributes {"type": "range", "min": "0", "max": "25", "value": "3"}
- `#mode` — select ; options Encode, Decode
- `#reverse` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#output` (p)
- `#status` (p)

Intentionally weak classroom toy; never use it to protect sensitive information. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
