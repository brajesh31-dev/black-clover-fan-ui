# Rosette Geometry

![Original unofficial Rosette Geometry illustration](assets/rosette-geometry.webp)

Compose a purely decorative botanical rosette using petals, color and central gap; export a generic original SVG, not any series emblem.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

## Source-specific state boundary

Count range5–12 determines ellipse count and rotations around 140,140, color is a native fixed option select, gap8–35 is central circle radius not literal annular measurement. Export serializes current original generated SVG outerHTML as rosette.svg, not an official emblem or separate source art asset.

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

Open `rosette-geometry/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./rosette-geometry --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-rosette-geometry-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-rosette-geometry@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
