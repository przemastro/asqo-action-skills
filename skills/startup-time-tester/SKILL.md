---
name: startup-time-tester
description: Compare cold and warm launch measurements with explicit limits in milliseconds.
---

# startup-time-tester

Input `launch-measurements` → output `startup-stats`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "launches": [
    {
      "kind": "cold",
      "ms": 300
    }
  ],
  "limits": {
    "cold": 250
  }
}
```

## Expected fields (dot paths)

```json
{
  "summary.0.over": 1
}
```
