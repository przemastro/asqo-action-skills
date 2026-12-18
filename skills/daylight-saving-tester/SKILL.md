---
name: daylight-saving-tester
description: Compare offsets at two specified instants and report the wall-clock shift. This does not search for every transition.
---

# daylight-saving-tester

Input `offset-window` → output `offset-shift`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "before": "2025-03-30T00:59:59Z",
  "after": "2025-03-30T01:00:00Z",
  "zone": "Europe/Warsaw"
}
```

## Expected fields (dot paths)

```json
{
  "shiftMinutes": 60
}
```
