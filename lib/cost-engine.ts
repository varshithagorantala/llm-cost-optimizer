export type ModelPricing = {
  inputPricePerMillion: number;
  outputPricePerMillion: number;
  cachedInputPricePerMillion?: number;
  cacheDiscount?: number;
  batchDiscount?: number;
};

export type WorkloadUsage = {
  requestsPerMonth: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  cacheShare?: number;
  batchShare?: number;
};

export type CostEstimate = {
  inputCost: number;
  outputCost: number;
  totalCost: number;
};

function validateNonNegativeNumber(
  value: number,
  fieldName: string
): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${fieldName} must be a finite, non-negative number.`);
  }
}

export function calculateMonthlyCost(
  usage: WorkloadUsage,
  pricing: ModelPricing
): CostEstimate {
  const {
    requestsPerMonth,
    inputTokensPerRequest,
    outputTokensPerRequest,
  } = usage;

  validateNonNegativeNumber(requestsPerMonth, "Requests per month");
  validateNonNegativeNumber(inputTokensPerRequest, "Input tokens per request");
  validateNonNegativeNumber(outputTokensPerRequest, "Output tokens per request");
  validateNonNegativeNumber(pricing.inputPricePerMillion, "Input price per million");
  validateNonNegativeNumber(pricing.outputPricePerMillion, "Output price per million");

  const cacheShare = usage.cacheShare ?? 0;
  const batchShare = usage.batchShare ?? 0;
  const cacheDiscount = pricing.cacheDiscount ?? 0;
  const batchDiscount = pricing.batchDiscount ?? 0;

  if (!Number.isFinite(cacheShare) || cacheShare < 0 || cacheShare > 100) {
    throw new Error("Cache share must be between 0 and 100.");
  }
  if (!Number.isFinite(batchShare) || batchShare < 0 || batchShare > 100) {
    throw new Error("Batch share must be between 0 and 100.");
  }
  if (!Number.isFinite(cacheDiscount) || cacheDiscount < 0 || cacheDiscount > 1) {
    throw new Error("Cache discount must be between 0 and 1.");
  }
  if (!Number.isFinite(batchDiscount) || batchDiscount < 0 || batchDiscount > 1) {
    throw new Error("Batch discount must be between 0 and 1.");
  }

  const cachedPrice = pricing.cachedInputPricePerMillion;
  if (cachedPrice !== undefined) {
    validateNonNegativeNumber(cachedPrice, "Cached input price per million");
  }

  const inputTokens = (requestsPerMonth * inputTokensPerRequest) / 1_000_000;
  const outputTokens = (requestsPerMonth * outputTokensPerRequest) / 1_000_000;

  // Cache and batch eligibility are estimated independently.
  // Cached tokens use their explicit price when available; otherwise
  // the legacy cache discount is used. Batch discount applies to the
  // batch-eligible share of the remaining non-cached input and output.
  const batchFactor = 1 - batchDiscount * (batchShare / 100);

const cachedInputCost =
  inputTokens * (cacheShare / 100) *
  (cachedPrice ?? pricing.inputPricePerMillion * (1 - cacheDiscount)) *
  batchFactor;

const uncachedInputCost =
  inputTokens * (1 - cacheShare / 100) *
  pricing.inputPricePerMillion * batchFactor;
const inputCost =
  cachedInputCost +
  uncachedInputCost;

const outputCost =
  outputTokens * pricing.outputPricePerMillion * batchFactor;

const totalCost = inputCost + outputCost;

if (![inputCost, outputCost, totalCost].every(Number.isFinite)) {
  throw new Error("Cost calculation exceeded the supported numeric range.");
}
return { inputCost, outputCost, totalCost };
}

export function compareModelCosts(
  usage: WorkloadUsage,
  currentModel: ModelPricing,
  alternativeModel: ModelPricing
) {
  const currentCost = calculateMonthlyCost(usage, currentModel);
  const alternativeCost = calculateMonthlyCost(usage, alternativeModel);
  const savings = currentCost.totalCost - alternativeCost.totalCost;

  return {
    currentCost: currentCost.totalCost,
    alternativeCost: alternativeCost.totalCost,
    savings,
    savingsPercentage:
      currentCost.totalCost > 0 ? (savings / currentCost.totalCost) * 100 : 0,
  };
}