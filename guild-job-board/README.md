# Guild Job Board

![Original unofficial Guild Job Board illustration](assets/guild-job-board.webp)

Move fictional peaceful guild errands through waiting, active and completed workflow columns; undo the most recent change.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled.

## Worked practice

Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns.

The independently executable example applies this sample from a fresh document:

1. Named `Sort books`.
2. Named `Sort books`.

Expected output: **2/4 COMPLETE** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named dynamic buttons are native and disabled at completion. Check focus after columns redraw and read the explicit complete count.

Fictional errands only, no real staffing or work tracking service. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `guild-job-board/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./guild-job-board --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-guild-job-board-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-guild-job-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
