---
name: sorting-filtering-tester
description: Check numeric ordering and exact field filters on supplied result rows.
---

# sorting-filtering-tester

Input `query-snapshot` → output `query-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "rows": [
    {
      "n": 2
    },
    {
      "n": 1
    }
  ],
  "sort": "n",
  "direction": "asc",
  "filter": {
    "n": 2
  }
}
```

## Expected fields (dot paths)

```json
{
  "misordered.0": 2,
  "outsideFilter.0": 2
}
```
