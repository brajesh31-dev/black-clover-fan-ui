# Report Editor: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#title` — input ; declared attributes {"maxlength": "50", "value": "Library report"}
- `#body` — textarea ; declared attributes {"maxlength": "240"}
- `#save` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#heading` (h2)
- `#preview` (p)
- `#count` (p)
- `#status` (p)

## Model and exact expected fixture

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

`#count` should read 3 words · 18/240 characters after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local plain-text report download only; no persistence or external submission.

Accessibility: Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.
