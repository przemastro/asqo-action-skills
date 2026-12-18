---
name: event-consistency-tester
description: Detect skipped, duplicate and out-of-order sequence numbers per aggregate in a recorded event stream.
---

# event-consistency-tester

Input `event-stream` → output `event-gaps`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "id": "a",
      "seq": 1,
      "type": "created"
    },
    {
      "id": "a",
      "seq": 3,
      "type": "done"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "issues.0.reason": "gap"
}
```
