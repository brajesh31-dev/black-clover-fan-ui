# Merit Rank

![Original unofficial Merit Rank illustration](assets/merit-rank.webp)

Explore fictional guild membership tiers from model merit points, with actual threshold progress and reversible adjustments.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four threshold pairs start at 0,20,50,80. Current points find the last threshold met; progress is fraction of the current tier interval. Increment/decrement adjusts five points clamped to zero through 100.

## Source-specific state boundary

At thresholds 20,50,80, the next tier starts with zero percent within that tier; top tier still spans 80–100, so 100 yields 100% OF TIER. Reset chooses initial27 points. The badge is sample label, not a real credential; native range constrains point values.

## Worked practice

Set points to 49 and add five to reach 54, moving from Reader to Archivist. Subtract five reverses tier; compare 0 and 100 endpoints.

The independently executable example applies this sample from a fresh document:

1. Value `#points` with value `49`.
2. Click `#add`.

Expected output: **Archivist** from `#badge`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Text badge, point line and percentage reveal state independently of progress bar.

Fictional arithmetic tiers only; no official membership or credential. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `merit-rank/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./merit-rank --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-merit-rank-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-merit-rank@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
