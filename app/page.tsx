import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Token<span className="text-cyan-400">Trim</span>
        </Link>

        <a
          href="#how-it-works"
          className="text-sm text-slate-300 transition hover:text-white"
        >
          How it works
        </a>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-20 md:grid-cols-2 md:pt-28">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            Smarter AI spending starts here
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Cut your LLM costs.
            <span className="mt-2 block text-cyan-400">
              Keep the quality.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Discover how much you could save on AI API usage with smarter
            model selection, prompt caching, batch processing, and intelligent
            routing.
          </p>

          <a
            href="#how-it-works"
            className="mt-9 inline-flex items-center rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Analyze My AI Costs
            <span className="ml-2" aria-hidden="true">
              →
            </span>
          </a>

          <p className="mt-4 text-sm text-slate-400">
            Transparent estimates. No made-up savings.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-cyan-950/20 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Monthly AI spending</p>
              <p className="mt-2 text-3xl font-bold">$4,800</p>
            </div>
            <div className="rounded-lg bg-cyan-400/10 px-3 py-2 text-sm font-medium text-cyan-300">
              Example
            </div>
          </div>

          <div className="my-7 h-px bg-slate-700" />

          <div className="space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">Current estimated cost</span>
                <span>$4,800</span>
              </div>
              <div className="h-3 rounded-full bg-slate-700">
                <div className="h-3 w-full rounded-full bg-slate-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">Illustrative optimized cost</span>
                <span className="text-cyan-300">$2,900</span>
              </div>
              <div className="h-3 rounded-full bg-slate-700">
                <div className="h-3 w-[60%] rounded-full bg-cyan-400" />
              </div>
            </div>
          </div>

          <div className="mt-7 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
            <p className="text-sm text-slate-300">
              Potential monthly savings
            </p>
            <p className="mt-1 text-3xl font-bold text-cyan-300">$1,900</p>
            <p className="mt-2 text-xs text-slate-400">
              Illustrative figures only — actual savings depend on your workload.
            </p>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-slate-800 bg-slate-900/50 px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Simple process
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Optimize your AI workload
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Understand your spending and compare practical ways to reduce it.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="text-2xl">01</div>
              <h3 className="mt-4 text-xl font-semibold">Describe your usage</h3>
              <p className="mt-3 leading-7 text-slate-400">
                Enter your AI models, request volume, token usage, and quality
                requirements.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="text-2xl">02</div>
              <h3 className="mt-4 text-xl font-semibold">Compare strategies</h3>
              <p className="mt-3 leading-7 text-slate-400">
                Evaluate model alternatives, caching, batch discounts, and
                intelligent routing.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="text-2xl">03</div>
              <h3 className="mt-4 text-xl font-semibold">See your savings</h3>
              <p className="mt-3 leading-7 text-slate-400">
                Review estimated monthly costs, annual savings, and a breakdown
                of each optimization.
              </p>
            </article>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 TokenTrim. Built for smarter AI spending.
      </footer>
    </main>
  );
}