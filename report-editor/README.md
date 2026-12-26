# Report Editor

![Original unofficial Report Editor illustration](assets/report-editor.webp)

Write a fictional guild report with live word and character counts, a model length limit, and a downloadable plain-text report.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

## Source-specific state boundary

Word count splits trimmed nonempty body on whitespace; character count is JS UTF-16 length (not graphemes), with maxlength240 on native user input. Clear affects only body. Export writes actual title + newline + body to guild-report.txt as plain text; the helper adds no further trailing newline. No real log submission or storage.

## Worked practice

Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

The independently executable example applies this sample from a fresh document:

1. Value `#body` with value `Three little words`.

Expected output: **3 words · 18/240 characters** from `#count`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.

Local plain-text report download only; no persistence or external submission. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `report-editor/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./report-editor --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-report-editor-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-report-editor@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
