---
name: anr-monitor
description: Separate ANR markers from input-dispatch timeout hints in recorded Android logs.
---

# anr-monitor

Input `android-log` → output `anr-signals`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "ANR in com.demo"
}
```

## Expected fields (dot paths)

```json
{
  "anr.0": 1
}
```
