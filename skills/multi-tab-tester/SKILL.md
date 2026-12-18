---
name: multi-tab-tester
description: Compare observed per-tab state revisions after explicit synchronization barriers. Exclude unsynchronized observations.
---

# multi-tab-tester

Input `tab-events` → output `tab-consistency`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "op": "barrier",
      "revision": 2
    },
    {
      "op": "read",
      "tab": "b",
      "revision": 1
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stale.0.tab": "b"
}
```
