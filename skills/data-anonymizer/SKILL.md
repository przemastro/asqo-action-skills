---
name: data-anonymizer
description: Remove all fields except explicitly reviewed scalar columns. Projection alone cannot guarantee anonymity.
---

# data-anonymizer

Input `projection-request` → output `projected-data`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "keep": [
    "region"
  ],
  "rows": [
    {
      "name": "QA",
      "region": "west"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "rows.0": {
    "region": "west"
  }
}
```
