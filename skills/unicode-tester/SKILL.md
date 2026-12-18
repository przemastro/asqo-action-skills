---
name: unicode-tester
description: Compare exact and NFC-normalized text, code point lengths and replacement characters.
---

# unicode-tester

Input `string-pairs` → output `unicode-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "pairs": [
    {
      "expected": "é",
      "actual": "é"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "checks.0.exact": false,
  "checks.0.canonical": true
}
```
