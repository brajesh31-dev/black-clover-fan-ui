# Guild Ticket Queue

![Original unofficial Guild Ticket Queue illustration](assets/guild-ticket-queue.webp)

Issue fictional priority tickets and call the next ticket by priority then arrival time; undo the last call.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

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

Open `guild-ticket-queue/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./guild-ticket-queue --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-guild-ticket-queue-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-guild-ticket-queue@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
