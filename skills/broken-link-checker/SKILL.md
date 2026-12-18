---
name: broken-link-checker
description: Classify recorded link status codes. Distinguish broken, redirected, restricted and transient responses.
---

# broken-link-checker

Input `link-observations` → output `link-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "links": [
    {
      "id": "docs",
      "status": 404
    },
    {
      "id": "faq",
      "status": 302
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "broken.0": "docs"
}
```
