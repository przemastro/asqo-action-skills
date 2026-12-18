---
name: timezone-tester
description: Compare explicit UTC instants to expected local wall times using the installed time zone database.
---

# timezone-tester

Input `zone-cases` → output `zone-verdicts`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "cases": [
    {
      "instant": "2025-01-01T00:00:00Z",
      "zone": "Europe/Warsaw",
      "expected": "2025-01-01T01:00:00"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "checks.0.matches": true
}
```
