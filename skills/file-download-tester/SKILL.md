---
name: file-download-tester
description: Check observed file name, byte length, MIME type and SHA-256 metadata against an explicit expected record. No file reads.
---

# file-download-tester

Input `download-metadata` → output `download-mismatch`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "expected": {
    "name": "a.txt",
    "size": 1,
    "type": "text/plain",
    "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  },
  "actual": {
    "name": "a.txt",
    "size": 0,
    "type": "text/plain",
    "sha256": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  }
}
```

## Expected fields (dot paths)

```json
{
  "mismatches.0": "size"
}
```
