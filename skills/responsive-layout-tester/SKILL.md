---
name: responsive-layout-tester
description: Compare viewport width with measured document width and required visible IDs for each recorded breakpoint.
---

# responsive-layout-tester

Input `viewport-results` → output `responsive-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "required": [
    "nav"
  ],
  "views": [
    {
      "width": 320,
      "scrollWidth": 360,
      "visible": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "views.0.overflow": 40
}
```
