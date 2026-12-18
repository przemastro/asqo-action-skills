# Local QA skills

All entries below run offline. Use the example input in each linked instruction. The results are candidates for human review. Keep batches under 96,000 JSON characters and exclude secrets.

## Contracts

| Skill | Input | Output | Scope |
|---|---|---|---|
| [synthetic-data-generator](skills/synthetic-data-generator/SKILL.md) | synthetic-request | generated-rows | Generate deterministic fictional records in memory using a reserved invalid email domain. No inserts. |
| [data-integrity-tester](skills/data-integrity-tester/SKILL.md) | relation-snapshot | integrity-results | Check foreign key membership in supplied exported rows. No live database access. |
| [data-reconciliation](skills/data-reconciliation/SKILL.md) | record-pair | reconciliation | Reconcile two exported datasets by unique string IDs and selected scalar columns. Values are omitted. |
| [data-migration-tester](skills/data-migration-tester/SKILL.md) | migration-snapshots | migration-results | Apply a supplied one-to-one column rename map and compare scalar values on stable string IDs in offline exports. |
| [data-anonymizer](skills/data-anonymizer/SKILL.md) | projection-request | projected-data | Remove all fields except explicitly reviewed scalar columns. Projection alone cannot guarantee anonymity. |
| [contract-tester](skills/contract-tester/SKILL.md) | recorded-exchanges | contract-results | Check recorded HTTP statuses and exact expected scalar fields. No requests are issued. |
| [pagination-tester](skills/pagination-tester/SKILL.md) | recorded-pages | page-findings | Check recorded sequential pages for repeated string IDs, page numbering and expected unique totals. |
| [sorting-filtering-tester](skills/sorting-filtering-tester/SKILL.md) | query-snapshot | query-findings | Check numeric ordering and exact field filters on supplied result rows. |
| [idempotency-tester](skills/idempotency-tester/SKILL.md) | retry-evidence | retry-findings | Compare recorded effect identifiers and resulting state digests across retries of the same request. |
| [wiremock-generator](skills/wiremock-generator/SKILL.md) | mock-responses | wiremock-mappings | Build in-memory WireMock GET mappings for exact local URL paths and supplied synthetic JSON responses. |
| [evidence-redactor](skills/evidence-redactor/SKILL.md) | text-evidence | redacted-draft | Remove complete lines with recognized sensitive patterns and explicit private strings. Review the draft locally before sharing. |
| [event-consistency-tester](skills/event-consistency-tester/SKILL.md) | event-stream | event-gaps | Detect skipped, duplicate and out-of-order sequence numbers per aggregate in a recorded event stream. |
| [schema-validator](skills/schema-validator/SKILL.md) | object-schema | schema-findings | Validate the flat object subset of JSON Schema with required keys, primitive types and additionalProperties. Reject unsupported constraints. |
| [api-error-handling-tester](skills/api-error-handling-tester/SKILL.md) | recorded-errors | error-contract | Check captured error status, application code and nonempty message fields against explicit expectations. |
| [graphql-tester](skills/graphql-tester/SKILL.md) | graphql-result | graphql-review | Validate recorded GraphQL data and errors envelope with expected top-level fields. Identify partial data. |
| [websocket-tester](skills/websocket-tester/SKILL.md) | socket-events | socket-issues | Verify open, send, receive and close ordering in captured WebSocket sessions with reconnects. |
| [crud-tester](skills/crud-tester/SKILL.md) | crud-trace | crud-findings | Check recorded create/read/update/delete sequences for consistent entity versions and deleted reads. |
| [mock-service-generator](skills/mock-service-generator/SKILL.md) | mock-responses | mock-table | Build a deterministic in-memory request lookup table with unique method and path keys. Starts no server. |
| [broken-link-checker](skills/broken-link-checker/SKILL.md) | link-observations | link-summary | Classify recorded link status codes. Distinguish broken, redirected, restricted and transient responses. |
| [browser-console-monitor](skills/browser-console-monitor/SKILL.md) | console-events | console-locations | Report console error and warning locations from captured logs without returning messages. |
| [network-request-monitor](skills/network-request-monitor/SKILL.md) | request-samples | request-issues | Find failed and slow request references in a normalized capture. Do not retain headers, URLs or response bodies. |
| [responsive-layout-tester](skills/responsive-layout-tester/SKILL.md) | viewport-results | responsive-summary | Compare viewport width with measured document width and required visible IDs for each recorded breakpoint. |
| [device-compatibility-tester](skills/device-compatibility-tester/SKILL.md) | platform-results | platform-diff | Check exported device matrix results for missing or divergent outcomes per test ID. |
| [cross-browser-tester](skills/cross-browser-tester/SKILL.md) | browser-results | browser-diff | Check recorded browser matrix for inconsistent outcomes and common failures. |
| [response-time-monitor](skills/response-time-monitor/SKILL.md) | latency-window | latency-stats | Summarize supplied millisecond samples and count threshold violations using nearest-rank percentiles. |
| [cpu-usage-monitor](skills/cpu-usage-monitor/SKILL.md) | cpu-window | cpu-stats | Find peak and longest consecutive run over a CPU threshold in evenly spaced normalized percentages. |
| [memory-leak-monitor](skills/memory-leak-monitor/SKILL.md) | memory-series | growth-signal | Compute least-squares memory growth per cycle on comparable post-cleanup samples. Growth alone does not establish a leak. |
| [battery-consumption-monitor](skills/battery-consumption-monitor/SKILL.md) | battery-trace | battery-drain | Estimate percentage points per hour from recorded unplugged samples. Reject charging intervals. |
| [startup-time-tester](skills/startup-time-tester/SKILL.md) | launch-measurements | startup-stats | Compare cold and warm launch measurements with explicit limits in milliseconds. |
| [recovery-tester](skills/recovery-tester/SKILL.md) | recovery-events | recovery-times | Measure outage-to-ready intervals and identify unresolved outages from timestamped status changes. |
| [concurrency-tester](skills/concurrency-tester/SKILL.md) | operation-intervals | concurrent-operations | Calculate observed peak concurrent operations using half-open start and end intervals. |
| [locale-tester](skills/locale-tester/SKILL.md) | locale-expectations | format-differences | Verify formatted numeric examples against the local Intl runtime. Comparison preserves nonbreaking spaces. |
| [timezone-tester](skills/timezone-tester/SKILL.md) | zone-cases | zone-verdicts | Compare explicit UTC instants to expected local wall times using the installed time zone database. |
| [daylight-saving-tester](skills/daylight-saving-tester/SKILL.md) | offset-window | offset-shift | Compare offsets at two specified instants and report the wall-clock shift. This does not search for every transition. |
| [unicode-tester](skills/unicode-tester/SKILL.md) | string-pairs | unicode-diff | Compare exact and NFC-normalized text, code point lengths and replacement characters. |
| [keyboard-navigation-tester](skills/keyboard-navigation-tester/SKILL.md) | focus-trace | focus-issues | Compare a recorded focus sequence with the intended tab order. Report missing controls and first divergence. |
| [screen-reader-tester](skills/screen-reader-tester/SKILL.md) | accessibility-snapshot | name-role-issues | Check captured accessible roles and names against supplied expectations. Requires separate real reader verification. |
| [font-scaling-tester](skills/font-scaling-tester/SKILL.md) | scale-captures | scale-issues | Compare recorded text heights against available container height at multiple positive font scales. |
| [session-expiration-tester](skills/session-expiration-tester/SKILL.md) | session-probes | expiry-issues | Check captured access verdicts at and after a known expiration boundary. Times must use the same clock. |
| [cookie-consent-tester](skills/cookie-consent-tester/SKILL.md) | consent-events | consent-violations | Check recorded optional cookie writes against explicit category consent and revocation events in trace order. |
| [browser-navigation-tester](skills/browser-navigation-tester/SKILL.md) | browser-history | history-mismatches | Replay recorded push, replace, back, forward and reload history events locally against expected path observations. |
| [mobile-crash-monitor](skills/mobile-crash-monitor/SKILL.md) | android-log | crash-lines | Identify AndroidRuntime fatal exception and native fatal signal markers in supplied logs. No raw lines returned. |
| [anr-monitor](skills/anr-monitor/SKILL.md) | android-log | anr-signals | Separate ANR markers from input-dispatch timeout hints in recorded Android logs. |
| [device-health-check](skills/device-health-check/SKILL.md) | device-snapshot | device-readiness | Check reported adapter connection, unlock state, foreground package and expected target without changing the device. |
| [environment-health-check](skills/environment-health-check/SKILL.md) | service-probes | service-readiness | Evaluate recorded mandatory service status and age at an explicit reference timestamp. No external probes. |
| [ai-regression-runner](skills/ai-regression-runner/SKILL.md) | golden-outputs | golden-results | Execute exact or NFC text assertions on recorded model outputs against approved golden labels. No live model call. |
| [evidence-collector](skills/evidence-collector/SKILL.md) | evidence-index | evidence-bundle | Collect unique artifact references per run, report missing links and avoid copying artifact bodies. |
| [gherkin-to-playwright](skills/gherkin-to-playwright/SKILL.md) | approved-ui-scenario | playwright-draft | Generate an async Playwright function for one approved visible, click, visible scenario on a prepared page. Use data-testid identifiers. |
| [gherkin-to-cypress](skills/gherkin-to-cypress/SKILL.md) | approved-ui-scenario | cypress-draft | Generate Cypress commands for a single approved visible, click, visible example using exact test IDs on a prepared page. |
| [page-object-generator](skills/page-object-generator/SKILL.md) | ui-controls | playwright-page | Generate Playwright page object factory source from reviewed unique test IDs. No file writes. |
| [screen-object-generator](skills/screen-object-generator/SKILL.md) | ui-controls | mobile-screen | Generate a WebdriverIO screen object factory using unique accessibility IDs. No driver interaction. |
| [etl-validator](skills/etl-validator/SKILL.md) | export-pair | etl-differences | Verify supplied ETL exports by record ID and explicit trim, uppercase, lowercase or identity transformations on text columns. |
| [database-validator](skills/database-validator/SKILL.md) | layer-exports | layer-diff | Check exported UI and API rows against a database export by stable ID and selected scalar fields. No database connection. |
| [file-download-tester](skills/file-download-tester/SKILL.md) | download-metadata | download-mismatch | Check observed file name, byte length, MIME type and SHA-256 metadata against an explicit expected record. No file reads. |
| [file-upload-tester](skills/file-upload-tester/SKILL.md) | upload-results | upload-mismatch | Evaluate recorded upload outcomes against a supplied MIME allowlist and inclusive byte limit. Does not transmit files. |
| [multi-tab-tester](skills/multi-tab-tester/SKILL.md) | tab-events | tab-consistency | Compare observed per-tab state revisions after explicit synchronization barriers. Exclude unsynchronized observations. |
| [service-worker-tester](skills/service-worker-tester/SKILL.md) | worker-snapshots | worker-staleness | Verify recorded post-activation asset digests against the intended release and list caches still using explicitly obsolete names. |
| [offline-mode-tester](skills/offline-mode-tester/SKILL.md) | network-trace | offline-issues | Verify supplied offline periods against application request records and expected offline UI indicators. Background traffic must be excluded. |
| [device-rotation-tester](skills/device-rotation-tester/SKILL.md) | rotation-snapshots | rotation-state | Compare required scalar view state before and after a recorded orientation change. Return keys only. |
| [app-lifecycle-tester](skills/app-lifecycle-tester/SKILL.md) | lifecycle-events | lifecycle-findings | Verify paired background and foreground observations with stable persisted state digests. Flag unfinished cycles. |
| [deep-link-tester](skills/deep-link-tester/SKILL.md) | link-results | route-findings | Verify observed package and destination for supplied deep-link outcomes without opening any URL. |
