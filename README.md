TokenTrim — LLM Cost Optimizer

TokenTrim is a Next.js and TypeScript application that estimates monthly LLM API costs from workload inputs. It compares model costs and demonstrates potential savings using a deterministic cost engine.

Features

- Enter workload and token usage details.
- Select a provider and model from the available catalog.
- Estimate monthly API costs.
- Compare the selected model with an alternative.
- Save workload details in browser localStorage.
- Run automated tests and project validation checks.

Important: Current model prices are illustrative demo values, not verified live provider prices. Some required assignment features are still planned.

Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Vitest
- ESLint
- GitHub Actions

Screenshots

Add at least three genuine screenshots of the working application before submission.

1. Home page: "TODO — Add screenshot"
2. Workload analysis page: "TODO — Add screenshot"
3. Cost estimate and comparison: "TODO — Add screenshot"

Demo Video

"TODO — Add a link to a recorded project demonstration."

Getting Started

Prerequisites

- Node.js 22 or a compatible supported version.
- npm.
- Git.

Installation

Clone the repository:

git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd llm-cost-optimizer
npm install

Replace "YOUR_PUBLIC_GITHUB_REPOSITORY_URL" with your actual repository URL.

Run Locally

npm run dev

Open http://localhost:3000 in your browser.

Validation Commands

npm test
npm run typecheck
npm run lint
npm run build

Environment Variables

The current deterministic cost calculation prototype does not require an LLM API key.

Future AI intake, database, and email features may require environment variables. Configure them on the server or deployment platform and never commit secrets to Git.

Deployment

Live application: "TODO — Add the deployed application URL."

The application can be deployed to a compatible Next.js hosting platform after the required features and production configuration are completed.

Architecture

See "ARCHITECTURE.md" (./ARCHITECTURE.md).

Testing

See "TESTS.md" (./TESTS.md).

Pricing Sources

See "PRICING_SOURCES.md" (./PRICING_SOURCES.md).

Model Quality Tiers

See "MODEL_TIERS.md" (./MODEL_TIERS.md).

AI Prompts

See "PROMPTS.md" (./PROMPTS.md).

Decisions

1. Next.js and TypeScript: Selected for a structured React application with type checking.
2. Deterministic calculations: Cost arithmetic is handled by code rather than an AI model.
3. Local storage: Used for basic browser-side workload persistence in the prototype.
4. Vitest: Used to test pricing and cost calculation logic.
5. Transparent pricing assumptions: Illustrative prices are identified as unverified instead of being presented as official provider prices.

Current Limitations

- Official model pricing has not yet been verified.
- Some model catalog entries are placeholders.
- AI-powered workload intake is not implemented.
- Quality-aware routing and provider-specific discount rules need further implementation.
- Lead capture, database storage, and transactional email are not implemented.
- Public shareable reports and dynamic social preview images are not implemented.
- Deployment and production performance targets still need verification.

Build Log

See "BUILD_LOG.md" (./BUILD_LOG.md) for the development history.