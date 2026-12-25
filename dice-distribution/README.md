# Dice Distribution

![Original unofficial Dice Distribution illustration](assets/dice-distribution.webp)

Enumerate the theoretical sum distribution for two model numbered dice of chosen side counts, with exact combinations and SVG-like bars; no gambling.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency.

## Worked practice

Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved.

The independently executable example applies this sample from a fresh document:

1. Value `#a` with value `3`.
2. Value `#b` with value `4`.

Expected output: **12 equally likely model combinations** from `#total`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

The count and per-sum labels report exact frequencies without needing bar length. Range inputs are native.

Pure combinatorics demonstration, no gambling, odds advice or wagering. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `dice-distribution/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./dice-distribution --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-dice-distribution-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-dice-distribution@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
