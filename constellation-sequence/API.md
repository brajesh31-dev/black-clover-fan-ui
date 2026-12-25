# Constellation Sequence: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#start` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#sample` (div)
- `#choices` (div)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

`#result` should read Sequence complete! after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). A fixed memory exercise, not random prediction or real star catalog.

Accessibility: Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.
