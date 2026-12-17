TokenTrim — Architecture

1. Overview

TokenTrim is a Next.js and TypeScript application that estimates monthly Large Language Model (LLM) API costs and compares model costs for a selected workload. The current MVP provides a workload input interface and a deterministic cost calculation engine.

The application currently uses illustrative model prices for demonstration. These estimates are not verified live provider prices.

2. Technology Stack

- Frontend: Next.js, React, TypeScript
- Styling: Tailwind CSS
- Cost calculation: TypeScript
- Testing: Vitest
- Code quality: ESLint and TypeScript
- CI: GitHub Actions
- Persistence: Browser localStorage for saved workload inputs

3. Architecture Diagram

User
 |
 v
Next.js User Interface
 |
 v
Workload Input and Validation
 |
 v
Model Price Catalog (lib/model-prices.ts)
 |
 v
Cost Engine (lib/cost-engine.ts)
 |
 v
Estimated Monthly Cost and Comparison
 |
 v
Browser localStorage

4. Data Flow

1. The user opens the workload analysis page.
2. The user selects a provider and model and enters workload values.
3. The application finds the selected model in the model price catalog.
4. The deterministic cost engine estimates monthly input and output token costs.
5. The interface displays the estimated monthly cost and an alternative model comparison.
6. The workload is saved in browser localStorage when the user saves it.

5. Design Decisions and Trade-offs

Decision 1: Next.js and TypeScript

Next.js provides a React-based application structure. TypeScript helps catch type errors during development.

Trade-off: The framework has more setup than a simple static HTML application.

Decision 2: Deterministic cost calculations

Cost calculations use explicit formulas instead of asking an AI model to perform arithmetic.

Trade-off: Deterministic calculations are predictable, but their accuracy depends on correct pricing data and eligibility rules.

Decision 3: Local browser persistence

The current application uses localStorage to retain workload inputs across reloads.

Trade-off: Data stays in the user's browser, but it is not synchronized across devices and is not suitable for shared reports or lead management.

Decision 4: Automated testing

Vitest tests the model price catalog and cost calculation functions.

Trade-off: Passing unit tests does not prove that the application uses accurate live prices or supports every provider-specific pricing rule.

Decision 5: Transparent estimates

The application identifies its prices as illustrative demo estimates.

Trade-off: The demo is useful for testing the workflow, but it should not be used for real purchasing decisions until the pricing catalog is verified.

6. Cost, Latency, and Scaling

The current cost engine performs local calculations without making an LLM API request. Therefore, cost calculations do not require an external AI call.

The current workload analysis does not yet implement an AI intake service, live provider pricing retrieval, or production database. These would require additional latency, monitoring, security, and API cost controls.

To support 10,000 reports per day, a future version could use server-side API routes, a persistent database, caching, request rate limits, background processing where appropriate, and monitoring. Capacity would need to be validated with load testing.

7. Current Limitations

- Model prices are illustrative and have not been verified against current official provider pricing.
- Provider-specific caching and batch pricing require verification and implementation.
- Task-specific quality tiers and intelligent routing are not fully implemented.
- AI-powered plain-English workload intake is not implemented.
- Lead capture, transactional email, and a production database are not implemented.
- Public shareable reports and dynamic social preview images are not implemented.
- Production rate limiting and a daily AI API spending limit are not implemented.

These limitations are documented to distinguish the current working prototype from planned features.