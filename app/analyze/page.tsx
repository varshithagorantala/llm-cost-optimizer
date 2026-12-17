"use client";

import { useEffect, useState } from "react";
import {
  calculateMonthlyCost,
  compareModelCosts,
} from "@/lib/cost-engine";
import { MODEL_PRICES } from "@/lib/model-prices";
import Link from "next/link";
type Workload = {
  name: string;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: string;
  quality: string;
  cacheShare: number;
  batchShare: number;
};

const defaultWorkload: Workload = {
  name: "Customer support",
  provider: "OpenAI",
  model: "gpt-4o",
  requests: 100000,
  inputTokens: 1000,
  outputTokens: 300,
  taskType: "Customer support",
  quality: "Balanced",
  cacheShare: 30,
  batchShare: 20,
};

const providers: Record<string, string[]> = Object.fromEntries(
  [...new Set(MODEL_PRICES.map((item) => item.provider))].map((provider) => [
    provider,
    MODEL_PRICES
      .filter((item) => item.provider === provider)
      .map((item) => item.model),
  ])
);
export default function AnalyzePage() {
  const [workload, setWorkload] = useState<Workload>(defaultWorkload);
  const [saved, setSaved] = useState(false);
  const [comparison, setComparison] = useState<{
  currentCost: number;
  alternativeCost: number;
  savings: number;
  savingsPercentage: number;
} | null>(null);
  const [monthlyCost, setMonthlyCost] = useState<number | null>(null);

  useEffect(() => {
  const restoreWorkload = () => {
    const stored = localStorage.getItem("tokentrim-workload");

    if (!stored) return;

    try {
      const savedWorkload = {
        ...defaultWorkload,
        ...JSON.parse(stored),
      };

      setWorkload(savedWorkload);

      const usage = {
        requestsPerMonth: savedWorkload.requests,
        inputTokensPerRequest: savedWorkload.inputTokens,
        outputTokensPerRequest: savedWorkload.outputTokens,
        cacheShare: savedWorkload.cacheShare,
        batchShare: savedWorkload.batchShare,
      };

      const currentModelPrice =
  MODEL_PRICES.find(
    (item) =>
      item.provider === savedWorkload.provider &&
      item.model === savedWorkload.model
  ) ?? MODEL_PRICES[0];

const alternativeModelPrice =
  MODEL_PRICES.find(
    (item) =>
      item.provider === savedWorkload.alternativeProvider &&
      item.model === savedWorkload.alternativeModel
  ) ?? MODEL_PRICES[1];

const result = calculateMonthlyCost(
  usage,
  currentModelPrice.pricing
);

const comparisonResult = compareModelCosts(
  usage,
  currentModelPrice.pricing,
  alternativeModelPrice.pricing
);

setMonthlyCost(result.totalCost);
setComparison(comparisonResult);
setSaved(true);
    } catch {
      localStorage.removeItem("tokentrim-workload");
    }
  };

  const frameId = requestAnimationFrame(restoreWorkload);

  return () => cancelAnimationFrame(frameId);
}, []);
  function update<K extends keyof Workload>(key: K, value: Workload[K]) {
    setWorkload((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

 function saveWorkload() {
  const usage = {
    requestsPerMonth: workload.requests,
    inputTokensPerRequest: workload.inputTokens,
    outputTokensPerRequest: workload.outputTokens,
    cacheShare: workload.cacheShare,
    batchShare: workload.batchShare,
  };

  const currentModelPrice = MODEL_PRICES.find(
    (item) =>
      item.provider === workload.provider &&
      item.model === workload.model
  );

  if (!currentModelPrice) {
    alert("Pricing for the selected model is unavailable.");
    return;
  }

  const providerModels = MODEL_PRICES.filter(
    (item) => item.provider === workload.provider
  );

  const alternativeModelPrice = providerModels
    .filter((item) => item.model !== workload.model)
    .sort(
      (a, b) =>
        a.pricing.inputPricePerMillion +
        a.pricing.outputPricePerMillion -
        b.pricing.inputPricePerMillion -
        b.pricing.outputPricePerMillion
    )[0];

  const result = calculateMonthlyCost(
    usage,
    currentModelPrice.pricing
  );

  setMonthlyCost(result.totalCost);

  if (alternativeModelPrice) {
    setComparison(
      compareModelCosts(
        usage,
        currentModelPrice.pricing,
        alternativeModelPrice.pricing
      )
    );
  } else {
    setComparison(null);
  }

  localStorage.setItem(
    "tokentrim-workload",
    JSON.stringify(workload)
  );

  setSaved(true);
}

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-cyan-400 hover:text-cyan-300">
          ← Back to TokenTrim
        </Link>

        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Workload configuration
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Tell us about your AI usage
          </h1>
          <p className="mt-4 leading-7 text-slate-400">
            Enter your workload details to prepare a cost estimate. You can
            edit these values before calculating your savings.
          </p>
        </div>

        <form
          className="mt-8 space-y-8 rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            saveWorkload();
          }}
        >
          <section>
            <h2 className="text-xl font-semibold">1. Workload details</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-slate-300">
                Workload name
                <input
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
                  value={workload.name}
                  onChange={(e) => update("name", e.target.value)}
                  required
                />
              </label>

              <label className="block text-sm text-slate-300">
                Task type
                <select
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
                  value={workload.taskType}
                  onChange={(e) => update("taskType", e.target.value)}
                >
                  {[
                    "Customer support",
                    "Coding",
                    "Content generation",
                    "Data extraction",
                    "Summarization",
                    "Classification",
                    "Reasoning",
                  ].map((task) => (
                    <option key={task}>{task}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-slate-300">
                AI provider
                <select
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
                  value={workload.provider}
                  onChange={(e) => {
                    const provider = e.target.value;
                    update("provider", provider);
                    update("model", providers[provider][0]);
                  }}
                >
                  {Object.keys(providers).map((provider) => (
                    <option key={provider}>{provider}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-slate-300">
                Current model
                <select
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
                  value={workload.model}
                  onChange={(e) => update("model", e.target.value)}
                >
                  {providers[workload.provider].map((model) => (
                    <option key={model}>{model}</option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="border-t border-slate-700 pt-7">
            <h2 className="text-xl font-semibold">2. Monthly usage</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {(
                [
                  ["requests", "Requests per month"],
                  ["inputTokens", "Average input tokens per request"],
                  ["outputTokens", "Average output tokens per request"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="block text-sm text-slate-300">
                  {label}
                  <input
                    type="number"
                    min={key === "requests" ? 1 : 0}
                    max={1_000_000_000}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
                    value={workload[key]}
                    onChange={(e) =>
                      update(key, Number(e.target.value) as never)
                    }
                    required
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="border-t border-slate-700 pt-7">
            <h2 className="text-xl font-semibold">3. Quality requirements</h2>
            <label className="mt-5 block text-sm text-slate-300">
              Required quality level
              <select
                className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
                value={workload.quality}
                onChange={(e) => update("quality", e.target.value)}
              >
                <option>Budget</option>
                <option>Balanced</option>
                <option>High accuracy</option>
              </select>
            </label>
          </section>

          <section className="border-t border-slate-700 pt-7">
            <h2 className="text-xl font-semibold">4. Optimization opportunities</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Percentages estimate what share of your workload could benefit
              from each optimization.
            </p>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <label className="block text-sm text-slate-300">
                Repeated-prefix share: {workload.cacheShare}%
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={workload.cacheShare}
                  onChange={(e) => update("cacheShare", Number(e.target.value))}
                  className="mt-3 w-full accent-cyan-400"
                />
              </label>

              <label className="block text-sm text-slate-300">
                Batch-eligible share: {workload.batchShare}%
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={workload.batchShare}
                  onChange={(e) => update("batchShare", Number(e.target.value))}
                  className="mt-3 w-full accent-cyan-400"
                />
              </label>
            </div>
          </section>

          <div className="flex flex-col gap-4 border-t border-slate-700 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="text-sm text-slate-400">
              {saved
                ? "Workload saved in this browser."
                : "Save your workload to keep it after a refresh."}
            </p>

            <button
              type="submit"
              className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Save Workload
            </button>
          </div>
        </form>
        {monthlyCost !== null && (
  <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-slate-900 p-6">
    <p className="text-sm text-slate-400">
      Estimated monthly AI cost
    </p>

    <p className="mt-2 text-3xl font-bold text-cyan-400">
      ${monthlyCost.toFixed(2)}
    </p>

    <p className="mt-2 text-sm text-slate-400">
      Based on your monthly request and token usage.
    </p>
  </div>
)}
{comparison !== null && (
  <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-900 p-6">
    <h2 className="text-xl font-bold">
      Model Cost Comparison
    </h2>

    <div className="mt-4 space-y-4">
      <div className="flex justify-between gap-4">
        <span className="text-slate-400">Current model cost</span>
        <span>${comparison.currentCost.toFixed(2)}</span>
      </div>

      <div className="flex justify-between gap-4">
        <span className="text-slate-400">Alternative model cost</span>
        <span>${comparison.alternativeCost.toFixed(2)}</span>
      </div>

      <div className="border-t border-slate-700 pt-4">
        <p className="text-slate-400">Potential monthly savings</p>
        <p className="mt-1 text-2xl font-bold text-cyan-400">
          ${comparison.savings.toFixed(2)}
        </p>
        <p className="mt-1 text-sm text-slate-400">
          {comparison.savingsPercentage.toFixed(2)}% savings
        </p>
      </div>
    </div>

    <p className="mt-4 text-xs text-slate-500">
      Demo estimates using illustrative prices, not verified live provider pricing.
    </p>
  </div>
)}
      </div>
    </main>
  );
}