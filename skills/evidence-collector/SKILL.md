---
name: evidence-collector
description: Collect unique artifact references per run, report missing links and avoid copying artifact bodies.
---

# evidence-collector

Input `evidence-index` → output `evidence-bundle`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runId": "R",
  "steps": [
    {
      "id": "a",
      "refs": [
        "img1",
        "img1"
      ]
    },
    {
      "id": "b",
      "refs": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "refs.length": 1,
  "missing.0": "b"
}
```
