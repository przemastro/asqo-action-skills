---
name: evidence-redactor
description: Remove complete lines with recognized sensitive patterns and explicit private strings. Review the draft locally before sharing.
---

# evidence-redactor

Input `text-evidence` → output `redacted-draft`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "OK\nqa@example.invalid",
  "privateStrings": [
    "QA-123"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "draft": "OK\n[redacted]"
}
```
