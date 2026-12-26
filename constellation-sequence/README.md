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

Open `constellation-sequence/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./constellation-sequence --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-constellation-sequence-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.1.1 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/clover-constellation-sequence@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.1.1 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./constellation-sequence`, `./constellation-sequence/style.css`, `./constellation-sequence/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.
