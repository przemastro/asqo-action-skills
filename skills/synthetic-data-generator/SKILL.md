---
name: synthetic-data-generator
description: Generate deterministic fictional records in memory using a reserved invalid email domain. No inserts.
---

# synthetic-data-generator

Input `synthetic-request` → output `generated-rows`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "count": 2,
  "start": 4
}
```

## Expected fields (dot paths)

```json
{
  "rows.1.id": 5
}
```
