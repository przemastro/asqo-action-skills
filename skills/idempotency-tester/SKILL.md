---
name: idempotency-tester
description: Compare recorded effect identifiers and resulting state digests across retries of the same request.
---

# idempotency-tester

Input `retry-evidence` → output `retry-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "attempts": [
    {
      "request": "a",
      "effect": "1",
      "digest": "x"
    },
    {
      "request": "a",
      "effect": "2",
      "digest": "x"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stable": false
}
```
