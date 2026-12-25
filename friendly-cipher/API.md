# Friendly Cipher: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#input` — textarea ; declared attributes {"maxlength": "180"}
- `#shift` — input range; declared attributes {"type": "range", "min": "0", "max": "25", "value": "3"}
- `#mode` — select ; options Encode, Decode
- `#reverse` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#output` (p)
- `#status` (p)

## Model and exact expected fixture

Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode.

The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched.

`#output` should read Meet at the library. after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Intentionally weak classroom toy; never use it to protect sensitive information.

Accessibility: Native message and shift controls, output and character count expose state without color.
