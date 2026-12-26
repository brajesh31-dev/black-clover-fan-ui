# Local privacy and data handling

State is page-local and examples contain artificial records. Explicit JSON/SVG downloads belong to the user and are not uploads. Do not enter real personal data, account information or credentials. A host origin or extension may have its own permissions; these demos are not a secure vault.

## Registration Ledger

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

**Practice:** Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

**Accessibility:** Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.

**Boundary:** Artificial records and local JSON export; do not enter personal identifiers. Review [source guide](../registration-ledger/README.md), [fixture](../registration-ledger/examples/scenario.json) and [actual selector contract](../registration-ledger/API.md).

## Rosette Geometry

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

**Practice:** Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

**Accessibility:** Native named ranges and color controls are keyboard operable. Summary names petal count independently of artwork.

**Boundary:** Original decorative plant-like SVG only, not official series emblem or hazardous symbolic instruction. Review [source guide](../rosette-geometry/README.md), [fixture](../rosette-geometry/examples/scenario.json) and [actual selector contract](../rosette-geometry/API.md).

## Ink Gradient

RGB endpoint hex strings are split into bytes. For n swatches sample i/(n−1) and round each interpolated channel. Swapping endpoints reverses the endpoints and recalculates all intermediate channels; one-unit differences at floating-point half-rounding ties can prevent exact byte-for-byte reversal.

**Practice:** Set black and white with three swatches. Middle becomes #808080. Swap and check reversed order with unchanged midpoint. More swatches produce different intermediate steps.

**Accessibility:** Read actual hex swatch labels and count; color itself is not sole feedback. Native color controls vary by browser.

**Boundary:** Digital colors only, local SVG export; not pigments or material prescriptions. Review [source guide](../ink-gradient/README.md), [fixture](../ink-gradient/examples/scenario.json) and [actual selector contract](../ink-gradient/API.md).

## Spiral Page

The mathematical Archimedean spiral uses 241 sampled points; t from zero to one defines radius r*t and angle t*n*2π. A polyline length sums distances between sampled neighbors.

**Practice:** Choose five turns and compare curve and numeric length; increasing radius stretches every sampled position from center. Export contains the actual line path, not an image.

**Accessibility:** The summary names turns and model length. Native ranges provide keyboard interaction; graph is not required to read output.

**Boundary:** Decorative geometry only, not manufacturing, real scale, or occult instructions. Review [source guide](../spiral-page/README.md), [fixture](../spiral-page/examples/scenario.json) and [actual selector contract](../spiral-page/API.md).

## Bookmark Print

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

**Practice:** Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

**Accessibility:** Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.

**Boundary:** Local generic SVG bookmark, no official logo or character imagery. Review [source guide](../bookmark-print/README.md), [fixture](../bookmark-print/examples/scenario.json) and [actual selector contract](../bookmark-print/API.md).

## Friendly Cipher

Toy Caesar shifts only ASCII Latin letters by selected offset, with sign determined by mode. Punctuation and case stay unchanged. Reverse copies current output into input and flips mode.

**Practice:** The encrypted initial note Phhw dw wkh oleudub. reverses to Meet at the library. Repeating reverse restores cipher text; numbers are untouched.

**Accessibility:** Native message and shift controls, output and character count expose state without color.

**Boundary:** Intentionally weak classroom toy; never use it to protect sensitive information. Review [source guide](../friendly-cipher/README.md), [fixture](../friendly-cipher/examples/scenario.json) and [actual selector contract](../friendly-cipher/API.md).

## Garden Fountain

For each chosen pair index and direction, the program constructs a quadratic decorative curve from center to symmetric endpoint. Height controls control-point elevation; summary is twice pair count.

**Practice:** Set five pairs for ten model arcs. Change height to 130; curve path coordinates update while count stays ten. Export captures actual vector geometry.

**Accessibility:** Native range controls and numerical arc count give nonvisual feedback. Decorative line shape is secondary.

**Boundary:** Pure ornament SVG; no real water systems, pressure, physical construction or hazardous advice. Review [source guide](../garden-fountain/README.md), [fixture](../garden-fountain/examples/scenario.json) and [actual selector contract](../garden-fountain/API.md).
