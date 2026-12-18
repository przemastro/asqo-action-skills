---
name: device-health-check
description: Check reported adapter connection, unlock state, foreground package and expected target without changing the device.
---

# device-health-check

Input `device-snapshot` → output `device-readiness`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "expected": "demo",
  "foreground": "other",
  "connected": true,
  "unlocked": true
}
```

## Expected fields (dot paths)

```json
{
  "blockers.0": "target"
}
```
