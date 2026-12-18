---
name: response-time-monitor
description: Summarize supplied millisecond samples and count threshold violations using nearest-rank percentiles.
---

# response-time-monitor

Input `latency-window` → output `latency-stats`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "p95": 10,
  "over": 2
}
```
