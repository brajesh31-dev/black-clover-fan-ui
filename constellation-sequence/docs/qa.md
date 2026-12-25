# Constellation Sequence: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#result` → **Sequence complete!** after the actions below.

1. Click `#start`.
2. Named `Moon`.
3. Named `Leaf`.
4. Named `Star`.
5. Named `Moon`.

### Additional manual boundary case

Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
