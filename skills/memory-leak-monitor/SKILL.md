---
name: memory-leak-monitor
description: Compute least-squares memory growth per cycle on comparable post-cleanup samples. Growth alone does not establish a leak.
---

# memory-leak-monitor

Input `memory-series` → output `growth-signal`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "samples": [
    10,
    12,
    14
  ],
  "limit": 1
}
```

## Expected fields (dot paths)

```json
{
  "slope": 2,
  "review": true
}
```
