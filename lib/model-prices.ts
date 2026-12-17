import type { ModelPricing } from "./cost-engine";

export type ModelPriceEntry = {
  provider: string;
  model: string;
  tier: "flagship" | "mid-tier" | "small";
  pricing: ModelPricing;
  sourceNote: string;
};

// Illustrative development prices in USD per 1 million tokens.
// Replace with verified official prices before production use.
const illustrativeSource =
  "Illustrative estimate only; official price not yet verified";

function entry(
  provider: string,
  model: string,
  tier: ModelPriceEntry["tier"],
  inputPricePerMillion: number,
  outputPricePerMillion: number,
): ModelPriceEntry {
  return {
    provider,
    model,
    tier,
    pricing: {
      inputPricePerMillion,
      outputPricePerMillion,
      cacheDiscount: 0,
      batchDiscount: 0,
    },
    sourceNote: illustrativeSource,
  };
}

export const MODEL_PRICES: ModelPriceEntry[] = [
  // OpenAI
 entry("OpenAI", "gpt-4o", "flagship", 2, 8),
  entry("OpenAI", "gpt-4o-mini", "mid-tier", 1, 4),
entry("OpenAI", "gpt-4o-mini-small", "small", 0.2, 0.8),
  // Anthropic
  entry("Anthropic", "Example flagship", "flagship", 5, 25),
  entry("Anthropic", "Example mid-tier", "mid-tier", 3, 15),
  entry("Anthropic", "Example small", "small", 1, 5),

  // Google Gemini
  entry("Google Gemini", "Example flagship", "flagship", 2, 12),
  entry("Google Gemini", "Example mid-tier", "mid-tier", 1, 4),
  entry("Google Gemini", "Example small", "small", 0.2, 0.8),

  // Mistral
  entry("Mistral", "Example flagship", "flagship", 2, 8),
  entry("Mistral", "Example mid-tier", "mid-tier", 1, 4),
  entry("Mistral", "Example small", "small", 0.2, 0.8),

  // DeepSeek
  entry("DeepSeek", "Example flagship", "flagship", 2, 8),
  entry("DeepSeek", "Example mid-tier", "mid-tier", 1, 4),
  entry("DeepSeek", "Example small", "small", 0.2, 0.8),

  // Hosted open-weight models
  entry("Hosted open-weight", "Example flagship", "flagship", 2, 8),
  entry("Hosted open-weight", "Example mid-tier", "mid-tier", 1, 4),
  entry("Hosted open-weight", "Example small", "small", 0.2, 0.8),
];