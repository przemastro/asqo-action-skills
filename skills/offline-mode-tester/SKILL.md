---
name: offline-mode-tester
description: Verify supplied offline periods against application request records and expected offline UI indicators. Background traffic must be excluded.
---

# offline-mode-tester

Input `network-trace` → output `offline-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "type": "offline"
    },
    {
      "type": "request"
    },
    {
      "type": "online"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "unexpectedRequests.0": 2,
  "missingIndicator": 1
}
```
