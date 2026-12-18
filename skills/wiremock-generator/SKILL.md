---
name: wiremock-generator
description: Build in-memory WireMock GET mappings for exact local URL paths and supplied synthetic JSON responses.
---

# wiremock-generator

Input `mock-responses` → output `wiremock-mappings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "responses": [
    {
      "path": "/cart",
      "status": 200,
      "body": {
        "count": 0
      }
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "mappings.0.request.urlPath": "/cart"
}
```
