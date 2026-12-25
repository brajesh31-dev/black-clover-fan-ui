# Constellation Sequence: keyboard and feedback review

Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

### Control inventory

- `#start` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects Sequence complete! at `#result`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
