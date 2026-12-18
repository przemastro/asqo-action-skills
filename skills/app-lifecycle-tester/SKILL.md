---
name: app-lifecycle-tester
description: Verify paired background and foreground observations with stable persisted state digests. Flag unfinished cycles.
---

# app-lifecycle-tester

Input `lifecycle-events` → output `lifecycle-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "op": "background",
      "digest": "a"
    },
    {
      "op": "resume",
      "digest": "b"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "lost.0": 1
}
```
