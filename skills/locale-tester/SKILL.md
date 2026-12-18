---
name: locale-tester
description: Verify formatted numeric examples against the local Intl runtime. Comparison preserves nonbreaking spaces.
---

# locale-tester

Input `locale-expectations` → output `format-differences`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "examples": [
    {
      "locale": "en-US",
      "value": 1234,
      "expected": "1234"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "mismatches.0.actual": "1,234"
}
```
