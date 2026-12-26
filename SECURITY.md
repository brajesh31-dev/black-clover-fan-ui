# Security policy

## Supported versions

The current maintained release line is 0.1.x. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/black-clover-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Candidate and model safeguards

Historical v0.1.0 release/package versions remain immutable. Verified v0.1.1 excludes the two named-character runtimes, all markup/art/examples and franchise data, and requires exact eligible JS/CSS, existing type-declaration and installed byte checks. Do not use source fallback as archive evidence. Actual npm staging, registry polling and publication remain deferred. The legacy publisher must not be invoked.

The toy cipher is not protection for private data, abstract route and geometry controls are not real navigation, security or engineering tools, and model jobs/capacity are not real staffing. Use fictional repro values and private disclosure for sensitive issues.
