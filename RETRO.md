TokenTrim — Project Retrospective

1. Hardest Bug and Debugging Process

The cost calculation and model selection workflow required careful debugging. One important issue was ensuring that the selected model's pricing, rather than a fixed catalog entry, was used for the calculation.

I addressed this by looking at how the workload was saved, how the selected model was identified, and how the cost calculation function received its pricing data.

This experience showed me that a user interface can appear correct while the underlying calculation uses incorrect data. Testing the actual logic is important, not just checking whether the page displays successfully.

Further details: Add the exact error, the test that exposed it, and the final fix you verified.

2. A Decision I Would Reconsider

The project currently uses illustrative model prices to demonstrate cost calculations. This helped me build and test the initial workflow without first completing the full pricing research.

However, a cost optimization tool depends heavily on accurate pricing. Placeholder model names and unverified prices limit the reliability of its recommendations.

If I were starting again, I would establish a verified model catalog and pricing-source document earlier. I would also separate provider-specific pricing rules from the general cost calculation logic.

This would make it easier to explain assumptions, validate calculations, and avoid presenting demonstration estimates as production-ready results.

3. Prompt Evolution and Invalid Inputs

The planned AI intake feature needs to convert plain-English workload descriptions into structured data. For example, a user might describe monthly request volume and token usage without specifying every field.

A reliable implementation should distinguish explicitly provided values from inferred values, validate the resulting JSON, and let users review the extracted information before calculating costs.

Invalid JSON, missing fields, and AI service failures must not silently produce misleading estimates. The application should preserve the original description and provide a manual-entry fallback.

Further details: Add actual prompt versions, experiments, and any breaking input you tested after implementing the AI intake feature.

4. AI Coding Tools and Verification

AI assistance helped me understand project structure, troubleshoot implementation problems, and prepare documentation. However, generated code should not be accepted without verification.

For this project, I ran the automated tests, TypeScript validation, lint checks, and production build. All eight existing tests passed, and the local validation commands succeeded on December 17, 2026.

This reinforced the importance of checking generated code through executable tests rather than relying only on explanations or visual output.

Further details: Name the AI coding tools you actually used and describe one specific incorrect suggestion or error you caught.

5. Self-Assessment

Rate each area from 1 to 10 based on your actual experience.

- Discipline: [Your rating]/10 — Explain how consistently you worked on the project.
- Code quality: [Your rating]/10 — Explain how you organized, tested, and maintained the code.
- Design: [Your rating]/10 — Explain the usability and visual consistency of the interface.
- Problem-solving: [Your rating]/10 — Explain how you investigated and fixed issues.
- Product thinking: [Your rating]/10 — Explain how well you considered user needs, cost accuracy, and limitations.

Final Reflection

The project helped me practice building a TypeScript application, implementing deterministic cost calculations, writing unit tests, and validating a production build. The next priority is to complete the missing features, verify official pricing, and test the application against the full assignment requirements.