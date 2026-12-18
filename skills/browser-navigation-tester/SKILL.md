---
name: browser-navigation-tester
description: Replay recorded push, replace, back, forward and reload history events locally against expected path observations.
---

# browser-navigation-tester

Input `browser-history` → output `history-mismatches`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "start": "/a",
  "events": [
    {
      "op": "push",
      "path": "/b",
      "observed": "/b"
    },
    {
      "op": "back",
      "observed": "/b"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "issues.0.step": 2
}
```
