# Diamond Tiles

![Original unofficial Diamond Tiles illustration](assets/diamond-tiles.webp)

Choose two colored geometric tiles to swap positions, retain the palette counts and undo the most recent swap.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Nine tile values initially repeat Emerald, Gold, Ivory three times. First click stores selection, second swaps two positions if distinct. Snapshots preserve old permutation and undo restores it.

## Worked practice

Select Tile 1 Emerald: summary requests second tile. Choose Tile 2 Gold and read new tile labels. Counts remain three each. Undo restores both positions and clears selection.

The independently executable example applies this sample from a fresh document:

1. Named `Tile 1 Emerald`.

Expected output: **SELECT SECOND TILE** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Each tile exposes index/color name and aria-pressed. Native buttons replaced on redraw may lose focus; inspect keyboard transitions.

A local decorative permutation exercise, no real inventory or value assignment. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `diamond-tiles/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./diamond-tiles --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-diamond-tiles-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-diamond-tiles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
