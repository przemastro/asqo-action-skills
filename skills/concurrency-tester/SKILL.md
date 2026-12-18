---
name: concurrency-tester
description: Calculate observed peak concurrent operations using half-open start and end intervals.
---

# concurrency-tester

Input `operation-intervals` → output `concurrent-operations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "operations": [
    {
      "start": 0,
      "end": 3
    },
    {
      "start": 1,
      "end": 4
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "peak": 2
}
```
