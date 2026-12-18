---
name: cpu-usage-monitor
description: Find peak and longest consecutive run over a CPU threshold in evenly spaced normalized percentages.
---

# cpu-usage-monitor

Input `cpu-window` → output `cpu-stats`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "samples": [
    2,
    6,
    9,
    10
  ],
  "limit": 8
}
```

## Expected fields (dot paths)

```json
{
  "longest": 2
}
```
