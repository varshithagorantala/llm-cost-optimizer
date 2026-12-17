TokenTrim — Test Documentation

1. Test Framework

- Framework: Vitest
- Language: TypeScript
- Run tests: "npm test"

2. Test Files

Test File| Tests
"lib/model-prices.test.ts"| 2
"lib/cost-engine.test.ts"| 6
Total| 8

3. Test Results

On December 17, 2026, all 8 automated tests passed.

The following additional checks also passed locally:

- TypeScript: "npm run typecheck"
- Lint: "npm run lint"
- Production build: "npm run build"

4. Coverage Areas

The current tests cover the model pricing catalog and cost calculation functionality.

Further testing should verify:

- Input and output token cost calculations.
- Zero usage and invalid inputs.
- Cached input and batch discount calculations.
- Prevention of overlapping discounts or double-counting.
- Missing model pricing.
- Valid and invalid AI intake responses.
- AI provider failures and timeouts.

These additional tests are planned and should not be considered completed until implemented.

5. Running Tests

Install dependencies:

"npm install"

Run the automated tests:

"npm test"

Run TypeScript validation:

"npm run typecheck"

Run lint:

"npm run lint"

Build the application:

"npm run build"

6. Limitations

Eight passing tests do not establish complete test coverage or confirm that illustrative prices match current official provider pricing. Provider-specific pricing behavior and unimplemented features require further testing.