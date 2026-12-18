---
name: session-expiration-tester
description: Check captured access verdicts at and after a known expiration boundary. Times must use the same clock.
---

# session-expiration-tester

Input `session-probes` → output `expiry-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "expires": 100,
  "probes": [
    {
      "at": 100,
      "allowed": true
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "lateAccess.0": 100
}
```
