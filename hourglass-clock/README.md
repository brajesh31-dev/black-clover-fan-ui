# Hourglass Clock

![Original unofficial Hourglass Clock illustration](assets/hourglass-clock.webp)

Run a local countdown with a live hourglass fill model, pause/resume and reset; no real timing or safety dependence.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Remaining milliseconds and a nullable deadline use monotonic performance.now; each 50 ms tick recomputes remaining from the deadline. Pause freezes remaining value, reset uses selected duration. Duration is disabled while running.

## Worked practice

Choose 20 seconds; display 20.0 s. Start for RUNNING, pause for PAUSED / READY, then reset for 20.0 s. Browser scheduler may affect rendering intervals.

The independently executable example applies this sample from a fresh document:

1. Value `#duration` with value `20`.
2. Click `#start`.
3. Click `#pause`.

Expected output: **PAUSED / READY** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Read numeric countdown and state summary. Native buttons disable impossible transitions; do not rely on visual sand motion.

Local illustrative timer only, not a safety, medical or precision timing instrument. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `hourglass-clock/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./hourglass-clock --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-hourglass-clock-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-hourglass-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
