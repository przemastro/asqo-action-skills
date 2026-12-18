---
name: environment-health-check
description: Evaluate recorded mandatory service status and age at an explicit reference timestamp. No external probes.
---

# environment-health-check

Input `service-probes` → output `service-readiness`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "now": 100,
  "maxAge": 20,
  "required": [
    "api"
  ],
  "probes": [
    {
      "id": "api",
      "at": 10,
      "ok": true
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stale.0": "api",
  "ready": false
}
```
