import { describe, expect, it } from "vitest";
import {
  calculateMonthlyCost,
  compareModelCosts,
} from "./cost-engine";

describe("calculateMonthlyCost", () => {
  it("calculates input and output costs correctly", () => {
    const result = calculateMonthlyCost(
      {
        requestsPerMonth: 100_000,
        inputTokensPerRequest: 1_000,
        outputTokensPerRequest: 300,
      },
      {
        inputPricePerMillion: 2,
        outputPricePerMillion: 8,
      }
    );

    expect(result.inputCost).toBe(200);
    expect(result.outputCost).toBe(240);
    expect(result.totalCost).toBe(440);
  });

  it("rejects negative request counts", () => {
    expect(() =>
      calculateMonthlyCost(
        {
          requestsPerMonth: -1,
          inputTokensPerRequest: 1000,
          outputTokensPerRequest: 300,
        },
        {
          inputPricePerMillion: 2,
          outputPricePerMillion: 8,
        }
      )
    ).toThrow(
      "Requests per month must be a finite, non-negative number."
    );
  });

  it("rejects negative model prices", () => {
    expect(() =>
      calculateMonthlyCost(
        {
          requestsPerMonth: 1000,
          inputTokensPerRequest: 100,
          outputTokensPerRequest: 50,
        },
        {
          inputPricePerMillion: -2,
          outputPricePerMillion: 8,
        }
      )
    ).toThrow(
      "Input price per million must be a finite, non-negative number."
    );
  });

  it("returns zero cost when there are no requests", () => {
    const result = calculateMonthlyCost(
      {
        requestsPerMonth: 0,
        inputTokensPerRequest: 1000,
        outputTokensPerRequest: 300,
      },
      {
        inputPricePerMillion: 2,
        outputPricePerMillion: 8,
      }
    );

    expect(result.inputCost).toBe(0);
    expect(result.outputCost).toBe(0);
    expect(result.totalCost).toBe(0);
  });
  it("calculates savings when an alternative model is cheaper", () => {
    const result = compareModelCosts(
      {
        requestsPerMonth: 100_000,
        inputTokensPerRequest: 1_000,
        outputTokensPerRequest: 300,
      },
      {
        inputPricePerMillion: 2,
        outputPricePerMillion: 8,
      },
      {
        inputPricePerMillion: 1,
        outputPricePerMillion: 3,
      }
    );

    expect(result.currentCost).toBe(440);
    expect(result.alternativeCost).toBe(190);
    expect(result.savings).toBe(250);
    expect(result.savingsPercentage).toBeCloseTo(56.82, 1);
  });
});
it("applies caching and batch discounts", () => {
  const result = calculateMonthlyCost(
    {
      requestsPerMonth: 1000,
      inputTokensPerRequest: 1000,
      outputTokensPerRequest: 500,
      cacheShare: 50,
      batchShare: 50,
    },
    {
      inputPricePerMillion: 2,
      outputPricePerMillion: 8,
      cacheDiscount: 0.5,
      batchDiscount: 0.2,
    }
  );

  expect(result.inputCost).toBeCloseTo(1.35);
  expect(result.outputCost).toBeCloseTo(3.6);
  expect(result.totalCost).toBeCloseTo(4.95);
});