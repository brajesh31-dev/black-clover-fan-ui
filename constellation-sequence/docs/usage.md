# Constellation Sequence: working usage tutorial

Study a fixed sequence of fictional star symbols, hide it, and reproduce the order with immediate progress and mismatch feedback.

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#start`.
2. Named `Moon`.
3. Named `Leaf`.
4. Named `Star`.
5. Named `Moon`.

Expected `#result` = **Sequence complete!**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. A fixed memory exercise, not random prediction or real star catalog.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
