---
name: etl-validator
description: Verify supplied ETL exports by record ID and explicit trim, uppercase, lowercase or identity transformations on text columns.
---

# etl-validator

Input `export-pair` → output `etl-differences`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "source": [
    {
      "id": "a",
      "n": " cart "
    }
  ],
  "target": [
    {
      "id": "a",
      "n": "cart"
    }
  ],
  "rules": {
    "n": "trim"
  }
}
```

## Expected fields (dot paths)

```json
{
  "changed.length": 0
}
```
