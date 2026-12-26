# Registration Ledger

![Original unofficial Registration Ledger illustration](assets/registration-ledger.webp)

Register fictional guild readers with normalized unique identifiers, reject duplicates, remove and restore records, and export the ledger.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

## Source-specific state boundary

Code normalization is trim + uppercase; accepts one or more A–Z/digits/hyphens (not a real identity or credential validator). Names need only nonempty and may repeat. Undo examines last removed record; if a newly added matching code conflicts, it leaves the undo stack intact and reports refusal rather than discarding history. Allowed restore appends to end, not original row position. JSON export preserves current array order with name/code, two-space indent/trailing newline. Avoid real personal identifiers.

## Worked practice

Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

The independently executable example applies this sample from a fresh document:

1. Click `#add`.

Expected output: **2 READERS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.

Artificial records and local JSON export; do not enter personal identifiers. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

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
