---
name: data-migration-tester
description: Apply a supplied one-to-one column rename map and compare scalar values on stable string IDs in offline exports.
---

# data-migration-tester

Input `migration-snapshots` → output `migration-results`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
      "qty": 5
    }
  ],
  "mapping": {
    "n": "qty"
  }
}
```

## Expected fields (dot paths)

```json
{
  "changed.length": 0
}
```
