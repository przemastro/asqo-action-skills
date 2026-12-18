---
name: websocket-tester
description: Verify open, send, receive and close ordering in captured WebSocket sessions with reconnects.
---

# websocket-tester

Input `socket-events` → output `socket-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    "open",
    "close",
    "send"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "invalid.0": 3
}
```
