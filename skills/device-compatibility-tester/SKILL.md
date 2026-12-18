---
name: device-compatibility-tester
description: Check exported device matrix results for missing or divergent outcomes per test ID.
---

# device-compatibility-tester

Input `platform-results` → output `platform-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "platforms": [
    "android",
    "ios"
  ],
  "tests": [
    {
      "id": "T",
      "results": {
        "android": "Pass",
        "ios": "Fail"
      }
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "divergent.0": "T"
}
```
