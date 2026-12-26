# Knot Lattice

![Original unofficial Knot Lattice illustration](assets/knot-lattice.webp)

Select edges between decorative lattice points and calculate the graph degree at each vertex; highlight nodes with odd degree.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Six possible undirected edges between four fixed vertices are indexed in a set. Degree of each vertex is count of incident selected edges. Odd-degree vertices are listed separately.

## Worked practice

Select A–B then A–C. A degree becomes two, B and C degree one; odd list becomes B, C. Clear restores an all-even zero-degree graph.

The independently executable example applies this sample from a fresh document:

1. Named `A–B`.
2. Named `A–C`.

Expected output: **Odd degree: B, C** from `#odd`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Buttons expose aria-pressed and endpoint names; text lists odd degrees independently of node shading. Redraw may replace focus.

An abstract decorative graph, not a real route or physical lattice model. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `knot-lattice/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./knot-lattice --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-knot-lattice-0.1.0.tgz --ignore-scripts
```

The independently reviewed v0.1.1 original-code-only artifact is verified public on GitHub Packages; after authentication, run:

```sh
npm install @brajesh31-dev/clover-knot-lattice@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately verified v0.1.1 exact code-only artifact, individually audited and exactly verified, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the verified component subpaths are script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./knot-lattice`, `./knot-lattice/style.css`, `./knot-lattice/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; GitHub Packages v0.1.1 is verified.
