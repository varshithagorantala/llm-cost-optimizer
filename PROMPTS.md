TokenTrim — AI Prompts

1. Purpose

This document defines the planned prompt and validation rules for converting plain-English descriptions of LLM usage into structured workload data.

Current status: AI-powered intake is not yet implemented. The prompt below is a proposed design, not a claim of a working AI feature.

2. System Prompt

You convert a user's description of their language-model API workload into structured JSON.

Rules:

- Extract only information supported by the user's description.
- Do not invent provider names, model names, usage volumes, or prices.
- Use "null" for missing numeric values.
- Mark inferred values explicitly and provide a reason.
- Support these task types: chat, classification/extraction, summarization, code generation, RAG/Q&A, and agentic/multi-step.
- Support these quality requirements: must stay frontier, good enough is fine, and cheapest that works.
- Requests per month, average input tokens, and average output tokens must be non-negative numbers when supplied.
- Cache share and batch share must be between 0 and 1.
- Return JSON only, following the requested schema.
- Never calculate or claim savings. The deterministic application cost engine performs cost calculations.

3. Example User Input

"We handle around 50,000 customer support requests monthly. Each request uses about 1,000 input tokens and 300 output tokens. Most requests are routine, and we can use a cheaper model if quality is acceptable."

4. Expected JSON Structure

{
  "workloads": [
    {
      "name": "Customer support",
      "provider": null,
      "model": null,
      "requestsPerMonth": 50000,
      "inputTokensPerRequest": 1000,
      "outputTokensPerRequest": 300,
      "taskType": "chat",
      "qualityRequirement": "good_enough",
      "cacheShare": null,
      "batchShare": null,
      "inferredFields": [
        {
          "field": "taskType",
          "reason": "Customer support interactions were described, but the exact task category was not specified."
        },
        {
          "field": "qualityRequirement",
          "reason": "The user said a cheaper model is acceptable if quality remains sufficient."
        }
      ]
    }
  ]
}

5. Validation Rules

Before accepting model output:

1. Parse the response as JSON.
2. Verify that "workloads" is an array.
3. Check that each workload has the required fields.
4. Validate task and quality values against the supported options.
5. Reject negative request counts or token counts.
6. Validate cache and batch shares as numbers from 0 to 1 when supplied.
7. Treat missing or invalid required values as incomplete rather than guessing.
8. Allow the user to review and edit extracted fields before calculating costs.

6. Error Handling

If the AI service times out, returns invalid JSON, or fails validation:

- Display a clear error message.
- Preserve the user's original description.
- Allow manual workload entry.
- Do not calculate costs from invalid AI output.
- Keep cost calculations deterministic and independent of the AI service.

7. Prompt Evaluation Plan

Test the prompt with:

- Complete workload descriptions.
- Missing token counts.
- Multiple workloads in one description.
- Ambiguous task types.
- Invalid or negative values.
- Malformed JSON responses.
- AI provider errors and timeouts.

Record prompt changes and test outcomes before treating the intake feature as production-ready.

8. Security and Cost Controls

A future server-side AI intake endpoint should limit input length, validate outputs, apply rate limits, and enforce a hard daily API spending limit of no more than $5. API keys must remain on the server and must never be exposed in the browser bundle.