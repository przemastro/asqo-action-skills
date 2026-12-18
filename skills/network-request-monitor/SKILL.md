---
name: network-request-monitor
description: Find failed and slow request references in a normalized capture. Do not retain headers, URLs or response bodies.
---

# network-request-monitor

Input `request-samples` → output `request-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "requests": [
    {
      "id": "a",
      "ms": 400,
      "status": 500
    }
  ],
  "limitMs": 300
}
```

## Expected fields (dot paths)

```json
{
  "slow.0": "a",
  "failed.0": "a"
}
```
