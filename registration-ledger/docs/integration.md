# Registration Ledger: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `registration-ledger/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./registration-ledger --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-registration-ledger-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

The exact source JS initializes a named franchise-character record. It is held source-only from the new v0.1.1 distribution; no new code-only installation command is supplied. Preserve the illustrated source, existing named data, rights notices and historical v0.1.0 records unchanged. This does not retroactively change prior artifacts; no new v0.1.1 package is advertised. Public npm submission is deferred.

### Real interaction integration

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 2 READERS. Reload the panel before repeating, because controls hold local state. Its script expects compatible native DOM and is not an exported library function, registered custom element or custom-event bus. The source fixture needs source HTML and artwork; neither is included in the separate v0.1.1 preview. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Artificial records and local JSON export; do not enter personal identifiers. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
