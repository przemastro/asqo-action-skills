---
name: gherkin-to-cypress
description: Generate Cypress commands for a single approved visible, click, visible example using exact test IDs on a prepared page.
---

# gherkin-to-cypress

Input `approved-ui-scenario` → output `cypress-draft`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "approved": true,
  "scenario": "Scenario: Cart\nGiven visible open\nWhen click open\nThen visible result"
}
```

## Expected fields (dot paths)

```json
{
  "ids.1": "open",
  "framework": "cypress"
}
```
