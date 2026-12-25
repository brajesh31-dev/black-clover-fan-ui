# Rosette Geometry

![Original unofficial Rosette Geometry illustration](assets/rosette-geometry.webp)

Compose a purely decorative botanical rosette using petals, color and central gap; export a generic original SVG, not any series emblem.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

## Worked practice

Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

The independently executable example applies this sample from a fresh document:

1. Value `#n` with value `9`.
2. Value `#gap` with value `30`.

Expected output: **9 DECORATIVE PETALS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native named ranges and color controls are keyboard operable. Summary names petal count independently of artwork.

Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `rosette-geometry/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./rosette-geometry --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-rosette-geometry-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-rosette-geometry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
