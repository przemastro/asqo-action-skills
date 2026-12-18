---
name: schema-validator
description: Validate the flat object subset of JSON Schema with required keys, primitive types and additionalProperties. Reject unsupported constraints.
---

# schema-validator

Input `object-schema` → output `schema-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "schema": {
    "type": "object",
    "properties": {
      "n": {
        "type": "integer"
      }
    },
    "required": [
      "n"
    ]
  },
  "value": {
    "n": "x"
  }
}
```

## Expected fields (dot paths)

```json
{
  "errors.0.key": "n"
}
```
