---
name: api-error-handling-tester
description: Check captured error status, application code and nonempty message fields against explicit expectations.
---

# api-error-handling-tester

Input `recorded-errors` → output `error-contract`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "errors": [
    {
      "expectedStatus": 400,
      "expectedCode": "bad",
      "status": 500,
      "body": {
        "code": "bad",
        "message": "bad input"
      }
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "violations.0.fields.0": "status"
}
```
