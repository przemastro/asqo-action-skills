---
name: mock-service-generator
description: Build a deterministic in-memory request lookup table with unique method and path keys. Starts no server.
---

# mock-service-generator

Input `mock-responses` → output `mock-table`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "responses": [
    {
      "method": "GET",
      "path": "/demo",
      "status": 200,
      "body": {}
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "routes.GET /demo.status": 200
}
```
