# Constellation Sequence

![Original unofficial Constellation Sequence illustration](assets/constellation-sequence.webp)

Study a fixed sequence of fictional star symbols, hide it, and reproduce the order with immediate progress and mismatch feedback.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

A fixed four-symbol sequence Moon, Leaf, Star, Moon is visible in study mode. Recall mode hides unreproduced symbols; correct input appends, mismatch sets failure and disables further choices. Reset clears entered state.

## Worked practice

Start and choose Leaf to get mismatch, then reset. Start again and choose Moon, Leaf, Star, Moon, completing all four items.

The independently executable example applies this sample from a fresh document:

1. Click `#start`.
2. Named `Moon`.
3. Named `Leaf`.
4. Named `Star`.
5. Named `Moon`.

Expected output: **Sequence complete!** from `#result`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named symbol buttons and text progress convey correctness independently of visual shapes; disabled choice after mismatch is intentional.

A fixed memory exercise, not random prediction or real star catalog. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `constellation-sequence/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./constellation-sequence --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-constellation-sequence-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-constellation-sequence@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
