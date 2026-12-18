---
name: deep-link-tester
description: Verify observed package and destination for supplied deep-link outcomes without opening any URL.
---

# deep-link-tester

Input `link-results` → output `route-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "packageName": "demo",
  "links": [
    {
      "id": "one",
      "expected": "cart",
      "actual": "home",
      "packageName": "demo"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "wrongRoute.0": "one"
}
```
