---
name: data-reconciliation
description: Reconcile two exported datasets by unique string IDs and selected scalar columns. Values are omitted.
---

# data-reconciliation

Input `record-pair` → output `reconciliation`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "source": [
    {
      "id": "1",
      "n": 5
    }
  ],
  "target": [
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
  "changed.0.key": "n"
}
```
