---
name: device-rotation-tester
description: Compare required scalar view state before and after a recorded orientation change. Return keys only.
---

# device-rotation-tester

Input `rotation-snapshots` → output `rotation-state`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "from": "portrait",
  "to": "landscape",
  "before": {
    "query": "a"
  },
  "after": {
    "query": ""
  },
  "preserve": [
    "query"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "lost.0": "query"
}
```
