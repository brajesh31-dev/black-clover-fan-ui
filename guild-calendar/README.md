# Guild Calendar

![Original unofficial Guild Calendar illustration](assets/guild-calendar.webp)

Calculate actual ending time of a fictional meeting and detect overlap against fixed guild appointments.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

## Source-specific state boundary

An empty native start time returns early, leaving previous result, card hit flags and summary visible without an invalid marker. Reset restores 09:15 and 60 minutes; otherwise choose a valid time to recalculate. Cross-midnight output wraps the displayed end only; it does not evaluate bookings on a following day. Strict overlap excludes touching boundaries.

## Worked practice

Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

The independently executable example applies this sample from a fresh document:

1. Value `#duration` with value `120`.

Expected output: **2 CONFLICTS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.

A toy same-day calendar model, not real reservations or timezone scheduling. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `guild-calendar/examples/index.html` in that origin. To pack from the historical illustrated source checkout and install the existing local archive offline (not the v0.1.1 code-only preview):

```sh
npm pack ./guild-calendar --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-clover-guild-calendar-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 artifacts and illustrated source archives remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and existing vetted type-only DOM declarations, software notices and package metadata. It contains no HTML, artwork, neutral SVG replacement, named fixtures, examples or applications. Consumers supply compatible authorized DOM markup; type declarations do not create runtime module exports.

After the eligible v0.1.1 GitHub Packages artifact is actually published and registry authentication/visibility verified, the conditional command is:

```sh
npm install @brajesh31-dev/clover-guild-calendar@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

No current v0.1.1 registry availability is asserted. Public npm preparation is separate and actual npmjs.org submission is deferred.
