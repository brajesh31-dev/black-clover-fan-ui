# Constellation Sequence: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value Sequence complete!.

Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Start hides unrecalled symbols and cannot be clicked again while recall active. A mismatch sets failure and disables every choice, preserving already entered correct prefix. Reset (Show sequence to retry) returns to study mode with fixed target and clears progress; no randomization, hint generation or musical sequence. Correct completion likewise disables choices. This is a symbolic decorative memory exercise.

### Input targets

- `#start` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#sample` (div)
- `#choices` (div)
- `#result` (p)
- `#status` (p)

A fixed memory exercise, not random prediction or real star catalog. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
