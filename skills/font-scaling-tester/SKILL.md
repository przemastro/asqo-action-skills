---
name: font-scaling-tester
description: Compare recorded text heights against available container height at multiple positive font scales.
---

# font-scaling-tester

Input `scale-captures` → output `scale-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "captures": [
    {
      "scale": 1,
      "text": 20,
      "container": 30
    },
    {
      "scale": 2,
      "text": 40,
      "container": 30
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "clipped.0": 2
}
```
