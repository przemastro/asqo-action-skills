---
name: contract-tester
description: Check recorded HTTP statuses and exact expected scalar fields. No requests are issued.
---

# contract-tester

Input `recorded-exchanges` → output `contract-results`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "exchanges": [
    {
      "expectedStatus": 200,
      "status": 200,
      "body": {
        "id": 5
      },
      "expected": {
        "id": 6
      }
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "results.0.mismatches.0": "id"
}
```
