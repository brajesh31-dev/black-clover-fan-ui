# Bookmark Print

![Original unofficial Bookmark Print illustration](assets/bookmark-print.webp)

Create a decorative bookmark with personalized initial, border motif and ribbon color; export a printable standalone SVG.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

## Worked practice

Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

The independently executable example applies this sample from a fresh document:

1. Value `#name` with value `YN`.
2. Value `#shape` with value `Circle`.

Expected output: **YN** from `#initial`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.

Local generic SVG bookmark, no official logo or character imagery. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `bookmark-print/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./bookmark-print --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-bookmark-print-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.1.1 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/clover-bookmark-print@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.1.1 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./bookmark-print`, `./bookmark-print/style.css`, `./bookmark-print/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.
