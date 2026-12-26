# Reading Estimate

![Original unofficial Reading Estimate illustration](assets/reading-estimate.webp)

Calculate a fictional grimoire reading estimate from pages and a chosen model pages-per-hour rate; compare total and remaining time.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Total pages set the completed range maximum. Remaining and total durations divide page counts by a selected positive rate. Progress percentage rounds completed divided by total.

## Worked practice

Default remaining model time is three hours. Set completed to sixty for 50% READ, then rate sixty for one model hour left. Reset restores the original page/rate values.

The independently executable example applies this sample from a fresh document:

1. Value `#done` with value `60`.
2. Value `#rate` with value `60`.

Expected output: **1.00 model hours left · 2.00 total** from `#estimate`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Read actual progress, count and numeric model estimate; do not rely on progress bar only.

Educational estimate, no actual reading performance prediction. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `reading-estimate/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./reading-estimate --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-reading-estimate-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.1.1 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/clover-reading-estimate@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.1.1 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./reading-estimate`, `./reading-estimate/style.css`, `./reading-estimate/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.
