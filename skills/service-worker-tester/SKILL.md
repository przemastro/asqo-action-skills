---
name: service-worker-tester
description: Verify recorded post-activation asset digests against the intended release and list caches still using explicitly obsolete names.
---

# service-worker-tester

Input `worker-snapshots` → output `worker-staleness`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "expected": {
    "app": "v2"
  },
  "actual": {
    "app": "v1"
  },
  "obsolete": [
    "old"
  ],
  "caches": [
    "old"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stale.0": "app",
  "obsolete.0": "old"
}
```
