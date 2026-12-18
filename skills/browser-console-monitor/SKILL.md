---
name: browser-console-monitor
description: Report console error and warning locations from captured logs without returning messages.
---

# browser-console-monitor

Input `console-events` → output `console-locations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "entries": [
    {
      "level": "error"
    },
    {
      "level": "warn"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "errors.0": 1
}
```
