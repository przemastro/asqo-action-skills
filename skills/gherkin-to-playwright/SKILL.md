---
name: gherkin-to-playwright
description: Generate an async Playwright function for one approved visible, click, visible scenario on a prepared page. Use data-testid identifiers.
---

# gherkin-to-playwright

Input `approved-ui-scenario` → output `playwright-draft`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "ids.2": "result",
  "framework": "playwright"
}
```
