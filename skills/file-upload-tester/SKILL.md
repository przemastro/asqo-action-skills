---
name: file-upload-tester
description: Evaluate recorded upload outcomes against a supplied MIME allowlist and inclusive byte limit. Does not transmit files.
---

# file-upload-tester

Input `upload-results` → output `upload-mismatch`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "types": [
    "text/plain"
  ],
  "maxBytes": 10,
  "uploads": [
    {
      "type": "text/plain",
      "bytes": 11,
      "accepted": true
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "mismatches.0": 1
}
```
