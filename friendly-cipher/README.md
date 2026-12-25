# Friendly Cipher

![Original unofficial Friendly Cipher illustration](assets/friendly-cipher.webp)

Encode and decode harmless fictional friendly notes using a toy Caesar shift; preserve case and punctuation, and export the result.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode.

## Worked practice

The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched.

The independently executable example applies this sample from a fresh document:

1. Click `#reverse`.

Expected output: **Meet at the library.** from `#output`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native message and shift controls, output and character count expose state without color.

Intentionally weak classroom toy; never use it to protect sensitive information. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `friendly-cipher/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./friendly-cipher --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-friendly-cipher-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-friendly-cipher@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
