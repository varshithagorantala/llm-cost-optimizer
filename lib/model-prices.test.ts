import { describe, expect, it } from "vitest";
import { MODEL_PRICES } from "./model-prices";

describe("MODEL_PRICES", () => {
  it("contains model entries", () => {
    expect(MODEL_PRICES.length).toBeGreaterThan(0);
  });

  it("has non-negative input and output prices", () => {
    for (const entry of MODEL_PRICES) {
      expect(entry.pricing.inputPricePerMillion).toBeGreaterThanOrEqual(0);
      expect(entry.pricing.outputPricePerMillion).toBeGreaterThanOrEqual(0);
    }
  });
});