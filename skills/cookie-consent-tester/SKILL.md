---
name: cookie-consent-tester
description: Check recorded optional cookie writes against explicit category consent and revocation events in trace order.
---

# cookie-consent-tester

Input `consent-events` → output `consent-violations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "op": "write",
      "category": "stats"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "violations.0": 1
}
```
