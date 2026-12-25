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

Open `knot-lattice/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./knot-lattice --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-knot-lattice-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-knot-lattice@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
