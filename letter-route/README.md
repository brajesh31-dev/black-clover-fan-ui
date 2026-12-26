# Letter Route

![Original unofficial Letter Route illustration](assets/letter-route.webp)

Find the fewest-hop route between fictional guild desks by breadth-first search, and close a hallway to see an alternate path.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

## Source-specific state boundary

This is a five-node abstract undirected graph with a single toggle disabling the Gate–Hall edge, not all connections to either node. Breadth-first search minimizes number of model hops, not geometry length; edge-array order resolves equal-hop alternatives. The displayed summary is constant and actual path/hop text conveys route. No real navigation or tactical use.

## Worked practice

The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

The independently executable example applies this sample from a fresh document:

1. Click `#closed`.

Expected output: **Gate → Garden → Study → Library · 3 hops** from `#path`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Route text explicitly names stops and hop count; checkbox and selects are native. Color is redundant to the route output.

Imaginary tiny graph, not real travel, tactical or navigation advice. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `letter-route/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./letter-route --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-letter-route-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-letter-route@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
