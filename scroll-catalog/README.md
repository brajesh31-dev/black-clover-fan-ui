# Scroll Catalog

![Original unofficial Scroll Catalog illustration](assets/scroll-catalog.webp)

Search and filter a fictional collection of scrolls, sort by page count or title, and open a record to read its metadata.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Five fixed records carry title, shelf and page count. Query filters case-insensitive substring, shelf is exact except All, and page/title sort orders the filtered list.

## Worked practice

Select East and pages: Ink studies, Garden record, Paper patterns. Open Garden record for 21 pages. Clear restores filters and detail prompt.

The independently executable example applies this sample from a fresh document:

1. Value `#shelf` with value `East`.
2. Value `#order` with value `pages`.
3. Named `Garden record`.

Expected output: **Garden record · East shelf · 21 pages** from `#detail`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named dynamic buttons are keyboard activatable; detail text conveys selected record. Filter changes replace buttons.

Fictional archive, not real catalog or lending service. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `scroll-catalog/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./scroll-catalog --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-scroll-catalog-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-scroll-catalog@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
