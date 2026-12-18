---
name: ai-regression-runner
description: Execute exact or NFC text assertions on recorded model outputs against approved golden labels. No live model call.
---

# ai-regression-runner

Input `golden-outputs` → output `golden-results`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "cases": [
    {
      "id": "x",
      "expected": "A",
      "actual": "B"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "failed.0": "x"
}
```
