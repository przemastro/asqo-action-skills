# ASQO action skills

Skills that interact with an application or device, generate test code, or apply approved code repairs. Add this public repository under **Connect → Sources → Skills and workflows** alongside the workflow and analysis source. Mission resolves skill IDs across the configured sources and pins their revisions.

## Package 0

See [contracts, lifecycle and audit](FOUNDATION.md) and the [design backlog](proposals/backlog.csv). Run `node tools/validate.mjs` and `node --test` before publishing.

## Package 1

Use exploratory-tester with the explore-and-review workflow from asqo-skills. Select a dedicated demo app and approve Android access. The skill requests one bounded exploration using the existing adapter and returns controls, steps and evidence references. Review visible text before sharing results. A partial session cannot establish complete coverage. The separate app-inspector remains unchanged. The updated Sandbox registry and validator are required for chat discovery and validation.

## Local QA expansion

See [skill contracts and examples](SKILLS.md). Use the matching Sandbox validator, refresh the sources and review pinned revisions. No added network or device permissions. Run `node --test` before publishing changes.

### What the offline skills do

The new action entries evaluate supplied traces or generate reviewable data and source code in memory. A trace check does not perform gestures, make HTTP requests, submit forms, write files, install a build, modify a database or call a model. An empty findings list only describes the evidence supplied. Adapter operations still use their existing approval path.

The UI generators accept exactly one approved English scenario with three steps. Use a single test ID after Given visible, When click and Then visible. Other steps are rejected. Never run unreviewed output. The optional smoke test needs Playwright with Chromium installed. Use `node tools/check-playwright.cjs` with the default bundled browser, or set CHROMIUM_PATH to an installed executable. It uses a local page and blocks external requests.
