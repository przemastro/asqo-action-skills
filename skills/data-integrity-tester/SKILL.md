---
name: data-integrity-tester
description: Check foreign key membership in supplied exported rows. No live database access.
---

# data-integrity-tester

Input `relation-snapshot` → output `integrity-results`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "parentIds": [
    "p1"
  ],
  "children": [
    {
      "parentId": "p2"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "orphans.0": 1
}
```
