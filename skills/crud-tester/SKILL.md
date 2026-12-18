---
name: crud-tester
description: Check recorded create/read/update/delete sequences for consistent entity versions and deleted reads.
---

# crud-tester

Input `crud-trace` → output `crud-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "operations": [
    {
      "op": "create",
      "version": "1"
    },
    {
      "op": "read",
      "version": "2"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "issues.0": 2
}
```
