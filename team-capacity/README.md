# Team Capacity

![Original unofficial Team Capacity illustration](assets/team-capacity.webp)

Assign harmless fictional guild duties to members with weighted workload capacity, rejecting over-allocation and releasing duties.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Each of three fictional members has capacity four weighted points. Individual arrays hold selected duty names/weights; total sums actual loads and the assignment refuses any proposed excess.

## Worked practice

Select duty weight three and assign to the original member. Total becomes 3/12 POINTS. Repeat to reject capacity excess. Release named duty to restore zero; other members remain unchanged.

The independently executable example applies this sample from a fresh document:

1. Value `#duty` with value `3`.
2. Click `#assign`.

Expected output: **3/12 POINTS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

The member heading gives numeric load, and a status explains rejection. Dynamic release buttons identify member and current list index.

No real staffing, workload safety or resource scheduling. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `team-capacity/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./team-capacity --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-team-capacity-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/clover-team-capacity@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
