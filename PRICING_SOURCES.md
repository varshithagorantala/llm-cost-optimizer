TokenTrim — Pricing Sources

Purpose

This document records official provider pricing pages that should be used to verify model input, output, caching, and batch prices.

Important: The prices currently used by TokenTrim are illustrative demo values. They have not yet been verified against the official sources below. Do not use the current estimates for real purchasing decisions.

Official Pricing Sources

Provider| Official Source| Verification Status
OpenAI| https://openai.com/api/pricing/| Not yet verified
Anthropic| https://www.anthropic.com/pricing#api| Not yet verified
Google Gemini| https://ai.google.dev/gemini-api/docs/pricing| Not yet verified
Mistral| https://mistral.ai/pricing| Not yet verified
DeepSeek| https://api-docs.deepseek.com/quick_start/pricing| Not yet verified
Hosted open-weight models| Provider-specific official pricing page required| Not yet selected

Data to Record

For every supported model, verify and record:

- Provider and exact model name.
- Input price per million tokens.
- Output price per million tokens.
- Cached-input price, where applicable.
- Batch pricing and eligibility, where applicable.
- Pricing currency and any relevant usage conditions.
- Official source URL.
- Date the price was checked.

Pricing Method

Monthly token cost is estimated from monthly request volume, average input tokens per request, average output tokens per request, and the applicable model prices.

Caching, batch processing, routing, and committed-use discounts must only be applied when the provider supports them and the workload meets the relevant eligibility requirements. Overlapping discounts must not be counted twice.

Update Policy

Before using TokenTrim for real cost decisions, verify each model's current prices directly from its official provider documentation. Record the actual verification date and update the model catalog and automated tests accordingly.

Current Limitations

- Official prices have not yet been verified for the current catalog.
- Some catalog model names are placeholders.
- Provider-specific caching and batch rules are not fully implemented.
- This document lists verification sources; it does not claim that pricing verification is complete.