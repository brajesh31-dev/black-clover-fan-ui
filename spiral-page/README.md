# Spiral Page

![Original unofficial Spiral Page illustration](assets/spiral-page.webp)

Draw an illustrative Archimedean spiral using turn count and radial extent; export the exact geometric path SVG.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors.

## Worked practice

Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image.

The independently executable example applies this sample from a fresh document:

1. Value `#turns` with value `5`.

Expected output: **5 TURNS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

The summary names turns and model length. Native ranges provide keyboard interaction; graph is not required to read output.

Decorative geometry only, not manufacturing, real scale, or occult instructions. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `spiral-page/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./spiral-page --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-spiral-page-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-spiral-page@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
