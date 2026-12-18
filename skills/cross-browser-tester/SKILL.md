---
name: cross-browser-tester
description: Check recorded browser matrix for inconsistent outcomes and common failures.
---

# cross-browser-tester

Input `browser-results` → output `browser-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "platforms": [
    "chromium",
    "webkit"
  ],
  "tests": [
    {
      "id": "B",
      "results": {
        "chromium": "Fail",
        "webkit": "Fail"
      }
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "commonFailures.0": "B"
}
```
