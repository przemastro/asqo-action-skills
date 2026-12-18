---
name: battery-consumption-monitor
description: Estimate percentage points per hour from recorded unplugged samples. Reject charging intervals.
---

# battery-consumption-monitor

Input `battery-trace` → output `battery-drain`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "readings": [
    {
      "minute": 0,
      "percent": 90
    },
    {
      "minute": 30,
      "percent": 85
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "pointsPerHour": 10
}
```
