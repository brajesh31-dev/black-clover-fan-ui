# Ink Gradient

![Original unofficial Ink Gradient illustration](assets/ink-gradient.webp)

Generate a sequence of interpolated RGB color swatches between two digital inks, select swatch count, and export a real SVG gradient strip.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate RGB channels; one-unit floating-point half-rounding differences can prevent exact byte-for-byte reversal.

## Source-specific state boundary

The SVG contains n discrete colored rectangles rather than a continuous gradient definition. Native n range2–8. Verified source-expression example: channel 0→3 at seven steps produces [0,1,1,2,2,3,3], but reversed swapped recomputation gives [0,0,1,2,2,3,3], from floating-point half-rounding. Do not assert exact reversal for all colors; existing three-swatch black/white fixture remains exact. Export the current original geometric SVG as gradient.svg, no image or material mixing advice.

## Worked practice

Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

The independently executable example applies this sample from a fresh document:

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#n` with value `3`.

Expected output: **#000000#808080#FFFFFF** from `#values`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

Digital colors only, local SVG export; not pigments or material prescriptions. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `ink-gradient/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./ink-gradient --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-ink-gradient-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-ink-gradient@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
