---
name: page-object-generator
description: Generate Playwright page object factory source from reviewed unique test IDs. No file writes.
---

# page-object-generator

Input `ui-controls` → output `playwright-page`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "controls": [
    {
      "name": "cart",
      "id": "open"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "framework": "playwright",
  "count": 1
}
```
