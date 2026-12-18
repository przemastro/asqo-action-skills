---
name: keyboard-navigation-tester
description: Compare a recorded focus sequence with the intended tab order. Report missing controls and first divergence.
---

# keyboard-navigation-tester

Input `focus-trace` → output `focus-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "expected": [
    "first",
    "last"
  ],
  "actual": [
    "first",
    "first"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "firstDifference": 1,
  "missing.0": "last"
}
```
