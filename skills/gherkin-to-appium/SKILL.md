---
name: gherkin-to-appium
version: 0.1.0
description: Convert approved, atomic Gherkin scenarios into maintainable Appium automation with traceable assertions and stable locators. Use when implementing mobile test automation from a reviewed scenario set.
---

# Gherkin to Appium

## Inputs

- Human-approved Gherkin scenarios and their IDs.
- Appium project conventions, language, framework, and device capabilities.
- Application map and locator evidence.

## Procedure

1. Confirm the scenario set is approved and the target test environment is explicit.
2. Map each Given/When/Then to a reusable page/screen action and an observable assertion.
3. Prefer accessibility ID and stable semantic selectors. Avoid brittle coordinates unless the adapter contract requires them and the limitation is recorded.
4. Keep test intent in scenarios and platform mechanics in page/screen objects or helpers.
5. Add setup/cleanup only within the approved test data scope. Make cleanup safe to rerun.
6. Preserve scenario IDs in test names or metadata for traceability.
7. Report unresolved steps, ambiguous expected results, and locator uncertainty instead of inventing behavior.
8. Request approval before writing to a protected branch, external test-management system, or shared environment.

## Outputs

- Proposed Appium test implementation aligned to the project conventions.
- Scenario-to-test mapping.
- Locator evidence and unresolved assumptions.
- Suggested verification command and expected artifacts.

## Requirements for manual implementation

Use the approved workspace and Appium project conventions. Obtain approval before writing externally or changing a protected branch. The local pilot returns a draft for review and has no access to the project or a device.

## Stop conditions

Stop if no project conventions or target platform can be established, the scenario is not approved, or the required action would affect production data.

## Local pilot 0.1.0

The pilot accepts an approved three-step QA scenario for Android or iOS. It generates a WebdriverIO test using accessibility IDs. Review the draft before use. The pilot accepts a JSON object and returns text for review. Use synthetic data only. It makes no network requests, writes no files and has no device access.

```json
{
  "approved": true,
  "environment": "QA",
  "platform": "Android",
  "framework": "WebdriverIO",
  "id": "QA-1",
  "steps": [
    {
      "line": "Given Login",
      "op": "visible",
      "accessibilityId": "login"
    },
    {
      "line": "When Continue",
      "op": "click",
      "accessibilityId": "continue"
    },
    {
      "line": "Then Home",
      "op": "visible",
      "accessibilityId": "home"
    }
  ]
}
```

Run `node --test skill.test.mjs` in this skill directory. To try the example from the repository root, run `node pilot.mjs gherkin-to-appium`. To test a different synthetic fixture, use `node pilot.mjs gherkin-to-appium example-input.json`. Run only reviewed code.
