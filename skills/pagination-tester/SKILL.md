---
name: pagination-tester
description: Check recorded sequential pages for repeated string IDs, page numbering and expected unique totals.
---

# pagination-tester

Input `recorded-pages` → output `page-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "pages": [
    {
      "number": 1,
      "ids": [
        "a"
      ]
    },
    {
      "number": 2,
      "ids": [
        "a",
        "b"
      ]
    }
  ],
  "total": 3
}
```

## Expected fields (dot paths)

```json
{
  "duplicates.0": "a",
  "shortfall": 1
}
```
