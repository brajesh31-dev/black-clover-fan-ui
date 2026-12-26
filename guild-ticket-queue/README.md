# Guild Ticket Queue

![Original unofficial Guild Ticket Queue illustration](assets/guild-ticket-queue.webp)

Issue fictional priority tickets and call the next ticket by priority then arrival time; undo the last call.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

## Source-specific state boundary

Issue trims name, silently ignores blank, and permits duplicate labels as distinct monotonic IDs. Scheduled priority comes before standard; ties sort original ID ascending, including restored ticket. Undo re-adds most recently called object and re-sorts by original ID; no undo of issue. Native call/undo disabled guard empty sets.

## Worked practice

Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

The independently executable example applies this sample from a fresh document:

1. Value `#priority` with value `1`.
2. Click `#issue`.

Expected output: **NEXT · Garden visitor** from `#next`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Read actual next-ticket text and ordered list. Disabled call and undo reflect current list and history.

Fictional service labels only; not a real priority policy or booking. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `guild-ticket-queue/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./guild-ticket-queue --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-guild-ticket-queue-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-guild-ticket-queue@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
