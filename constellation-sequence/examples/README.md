# Constellation Sequence: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#start`.
2. Named `Moon`.
3. Named `Leaf`.
4. Named `Star`.
5. Named `Moon`.

Expected: Sequence complete! at `#result`. Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional. A fixed memory exercise, not random prediction or real star catalog. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
