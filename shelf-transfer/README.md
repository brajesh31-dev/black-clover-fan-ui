# Shelf Transfer

![Original unofficial Shelf Transfer illustration](assets/shelf-transfer.webp)

Move decorative indivisible tokens between two fictional shelves with capacity constraints while conserving the total.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

## Worked practice

Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

The independently executable example applies this sample from a fresh document:

1. Click `#right`.

Expected output: **West · 3/6** from `#shelves h3`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Read shelf headings and conserved total. The status explains rejected transfer; native direction buttons expose operation.

Toy storage allocation, not real logistics or safe stacking calculations. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `shelf-transfer/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./shelf-transfer --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-shelf-transfer-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-shelf-transfer@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
