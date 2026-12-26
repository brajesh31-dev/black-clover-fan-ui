# Rosette Geometry: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `rosette-geometry/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./rosette-geometry --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-rosette-geometry-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-rosette-geometry@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.

### Real interaction integration

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 9 DECORATIVE PETALS. Reload the panel before repeating, because controls hold local state. Its script expects compatible native DOM and is not an exported library function, registered custom element or custom-event bus. The source fixture needs source HTML and artwork; neither is included in the separate v0.1.1 preview. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
