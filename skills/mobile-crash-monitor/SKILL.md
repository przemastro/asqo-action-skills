---
name: mobile-crash-monitor
description: Identify AndroidRuntime fatal exception and native fatal signal markers in supplied logs. No raw lines returned.
---

# mobile-crash-monitor

Input `android-log` → output `crash-lines`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "AndroidRuntime: FATAL EXCEPTION: main"
}
```

## Expected fields (dot paths)

```json
{
  "markers.0.line": 1
}
```
