---
name: database-validator
description: Check exported UI and API rows against a database export by stable ID and selected scalar fields. No database connection.
---

# database-validator

Input `layer-exports` → output `layer-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "database": [
    {
      "id": "1",
      "n": 5
    }
  ],
  "ui": [
    {
      "id": "1",
      "n": 5
    }
  ],
  "api": [
    {
      "id": "1",
      "n": 7
    }
  ],
  "columns": [
    "n"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "api.changed.0.key": "n",
  "ui.changed.length": 0
}
```
