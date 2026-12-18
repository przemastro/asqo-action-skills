---
name: recovery-tester
description: Measure outage-to-ready intervals and identify unresolved outages from timestamped status changes.
---

# recovery-tester

Input `recovery-events` → output `recovery-times`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "ms": 10,
      "status": "down"
    },
    {
      "ms": 25,
      "status": "ready"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "intervals.0": 15
}
```
