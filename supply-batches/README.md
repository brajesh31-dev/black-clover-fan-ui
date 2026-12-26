# Supply Batches

![Original unofficial Supply Batches illustration](assets/supply-batches.webp)

Split a fictional shipment into full crates of chosen capacity and a remainder, showing every modeled crate and exact total.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Integer token quantity divided by crate capacity yields floor quotient and modulus. Each full crate displays capacity; a final crate appears only when remainder is positive.

## Source-specific state boundary

Native quantity range0–48 and positive capacity3–12 ensure the divisor is nonzero. Zero quantity yields zero full, zero remainder and no crate; divisible quantity creates only full crates. Reset sets 26 and8. No physical substance, actual crate size or safety instruction.

## Worked practice

Initial 26 tokens at capacity eight means three full and two remainder. Set capacity five for five full and one remainder. Select a divisible combination to see no partial crate.

The independently executable example applies this sample from a fresh document:

1. Value `#capacity` with value `5`.

Expected output: **5 full · 1 remainder** from `#result`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Output text describes quotient and remainder regardless of illustrated crate shapes. Native ranges show values.

Toy arithmetic, no actual shipping, weight or storage guidance. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `supply-batches/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./supply-batches --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-supply-batches-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-supply-batches@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
