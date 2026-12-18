# ASQO action skills

Skills that interact with an application or device, generate test code, or apply approved code repairs. Add this public repository under **Connect → Sources → Skills and workflows** alongside the workflow and analysis source. Mission resolves skill IDs across the configured sources and pins their revisions.

## Package 0

See [contracts, lifecycle and audit](FOUNDATION.md) and the [design backlog](proposals/backlog.csv). Run `node tools/validate.mjs` and `node --test` before publishing.

## Package 1

Use exploratory-tester with the explore-and-review workflow from asqo-skills. Select a dedicated demo app and approve Android access. The skill requests one bounded exploration using the existing adapter and returns controls, steps and evidence references. Review visible text before sharing results. A partial session cannot establish complete coverage. The separate app-inspector remains unchanged. The updated Sandbox registry and validator are required for chat discovery and validation.
