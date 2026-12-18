---
name: screen-reader-tester
description: Check captured accessible roles and names against supplied expectations. Requires separate real reader verification.
---

# screen-reader-tester

Input `accessibility-snapshot` → output `name-role-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "controls": [
    {
      "id": "a",
      "expectedRole": "button",
      "role": "button",
      "name": ""
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "missingName.0": "a"
}
```
