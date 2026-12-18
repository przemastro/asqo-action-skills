---
name: graphql-tester
description: Validate recorded GraphQL data and errors envelope with expected top-level fields. Identify partial data.
---

# graphql-tester

Input `graphql-result` → output `graphql-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "fields": [
    "user"
  ],
  "response": {
    "data": {
      "user": null
    },
    "errors": [
      {
        "message": "missing"
      }
    ]
  }
}
```

## Expected fields (dot paths)

```json
{
  "partial": true,
  "errorCount": 1
}
```
