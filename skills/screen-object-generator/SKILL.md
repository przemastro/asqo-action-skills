---
name: screen-object-generator
description: Generate a WebdriverIO screen object factory using unique accessibility IDs. No driver interaction.
---

# screen-object-generator

Input `ui-controls` → output `mobile-screen`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "framework": "webdriverio",
  "count": 1
}
```
