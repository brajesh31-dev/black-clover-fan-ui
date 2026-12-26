# Installation and independent consumer integration

## Complete illustrated source

Obtain the authorized source and serve its root through a loopback HTTP server:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/. Use category filter, chapter search or the standalone link. The gallery loads the same local native document that each chapter exposes directly. Keep chapter folder names and relative markup/style/script/art paths intact. Source examples need HTTP for their local fixture JSON; no production framework or account is required.

Try [Guild Job Board](../guild-job-board/index.html): choose Sort books twice to advance its fictional errand state and observe the updated count, then Undo. Its local workflow is independent of the other chapters. Registration Ledger and Team Capacity remain available in the illustrated source but held from proposed code distribution due to named character records.

## Historical and verified archive paths

Historical v0.1.0 used neutral geometry and HTML under the prior package design. Preserve existing release and package versions; do not assume that package is the proposed new format. Verified v0.1.1 candidate includes reviewed original JS/CSS, audited existing type-only declarations, code-focused docs/license and necessary metadata only. No HTML, source or neutral artwork, examples or unreviewed franchise data. Two held runtimes are excluded, leaving 23 candidate controls plus umbrella subject to exact review.

Public npm staging, registry polling, login and submission remain deferred. Download a specific verified GitHub release archive and install its actual file into a clean separate consumer folder with scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use the actual file from the [verified distribution inventory](STAGING-INVENTORY.md). To install the verified GitHub umbrella with authorized registry authentication, use:

    npm install @brajesh31-dev/black-clover-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Individual commands appear in each eligible independent chapter guide. Public npm submission remains deferred.

## Host-owned compatible markup

The original runtimes are native document-level IIFEs. There are no documented runtime factory exports, custom-element mount methods or CustomEvent APIs. Existing types describe selectors and fixtures. Read the source document and selector contract, provide compatible original host markup, keep IDs unique, run script after markup exists and review global styles. The source gallery's isolated iframe is the existing independent-document model; a host with co-located instances must design/test isolation separately.

A code-only archive does not include a runnable illustrated demo. Supply independent original or appropriately licensed design assets. Do not copy held runtimes, franchise data or source artwork into the candidate's host as a workaround.

Verify installed native controls using exact installed script/style paths and compare response bytes to the reviewed source. Source markup/art may be test-only fixtures outside the package; reject fallback to source runtime. Review actual native actions, visible output, disabled state and fixture expectations.

## Troubleshooting

- Gallery preview blank: verify local server root and chapter document/script/style paths.
- Example fixture fails: use loopback HTTP, not file URI, and inspect the actual JSON/target selector.
- Native control inert: inspect unique IDs, native input/change/click behavior, script load order and disabled constraints.
- Missing art from original-code package: intentional; host owns presentation.
- If GitHub Packages is inaccessible, use an exact reviewed release archive or authorized source; public npm submissions remain deferred.

See [architecture](ARCHITECTURE.md), [examples](EXAMPLES.md), [testing](TESTING.md) and [packages](PACKAGES.md). Existing development browser checks use locked tooling; unavailable browser verification remains pending, not passed.
