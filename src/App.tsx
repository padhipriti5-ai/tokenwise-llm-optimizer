import { Link } from 'react-router-dom'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Workload from './pages/Workload'
import {
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingDown,
  BarChart3,
  Check,
  Menu,
} from "lucide-react";

const features = [
  {
    icon: TrendingDown,
    title: "Find cheaper models",
    description:
      "Discover lower-cost AI models that can handle your workload without unnecessary spending.",
  },
  {
    icon: BarChart3,
    title: "Understand your costs",
    description:
      "See your monthly AI spending, token usage and potential savings in one clear report.",
  },
  {
    icon: Zap,
    title: "Optimize automatically",
    description:
      "Explore caching, batch pricing and intelligent model routing opportunities.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-[#080b18] text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080b18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600">
              <Zap size={21} fill="white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Token<span className="text-violet-400">Wise</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
          </div>

          <a
            href="#optimizer"
            className="hidden items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-violet-100 sm:flex"
          >
            <Link to="/workload">Try for free</Link> <ArrowRight size={16} />
          </a>

          <a href="#features" className="text-white md:hidden" aria-label="View features">
            <Menu size={25} />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <main>
        <section className="relative overflow-hidden px-6 pb-24 pt-24 md:pb-32 md:pt-32">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />

          <div className="relative mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
              <Sparkles size={16} />
              Smarter AI spending starts here
            </div>

            <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Stop overpaying
              <br />
              for <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">AI APIs.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl">
              Find the smartest way to reduce your LLM costs.
              Compare models, optimize token usage and discover
              how much your team could save.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#optimizer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-8 py-4 font-semibold shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 sm:w-auto"
              >
                <Link to="/workload">Calculate my savings</Link><ArrowRight size={19} />
              </a>

              <a
                href="#how-it-works"
                className="rounded-xl border border-white/15 px-8 py-4 font-medium text-slate-300 transition hover:border-white/40 hover:text-white"
              >
                See how it works
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-emerald-400" />
                Free to use
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-emerald-400" />
                No login required
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-emerald-400" />
                Instant analysis
              </span>
            </div>
          </div>
        </section>

        {/* Preview */}
        <section id="optimizer" className="px-6 pb-24">
          <div className="mx-auto max-w-5xl">
            <div className="rounded-2xl border border-white/10 bg-[#111629] p-5 shadow-2xl shadow-violet-950/30 md:p-8">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Optimization preview</p>
                  <h2 className="mt-1 text-xl font-bold">
                    Your AI spending overview
                  </h2>
                </div>
                <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-400">
                  <span className="flex items-center gap-2">
                    <TrendingDown size={16} /> Savings opportunity
                  </span>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#080d1d] p-5">
                  <p className="text-sm text-slate-400">Current monthly spend</p>
                  <h3 className="mt-3 text-3xl font-bold">$2,400</h3>
                  <p className="mt-2 text-xs text-slate-500">Illustrative example</p>
                </div>

                <div className="rounded-xl border border-violet-400/30 bg-violet-500/10 p-5">
                  <p className="text-sm text-violet-300">Optimized monthly spend</p>
                  <h3 className="mt-3 text-3xl font-bold">$1,560</h3>
                  <p className="mt-2 text-xs text-slate-400">Illustrative example</p>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                  <p className="text-sm text-emerald-400">Potential monthly savings</p>
                  <h3 className="mt-3 text-3xl font-bold text-emerald-400">$840</h3>
                  <p className="mt-2 text-xs text-slate-500">Illustrative example · 35%</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#080d1d] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Optimization opportunities</p>
                  <span className="text-xs text-slate-500">Example only</span>
                </div>

                <div className="mt-5 space-y-5">
                  {[
                    { name: "Model downgrade", value: "40%", width: "40%" },
                    { name: "Prompt caching", value: "25%", width: "25%" },
                    { name: "Batch processing", value: "20%", width: "20%" },
                    { name: "Smart routing", value: "15%", width: "15%" },
                  ].map((item) => (
                    <div key={item.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-slate-300">{item.name}</span>
                        <span className="text-violet-300">{item.value}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-400"
                          style={{ width: item.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">
              Preview figures are illustrative, not calculated customer results.
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-white/10 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
                Why TokenWise?
              </p>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                Make every AI token count.
              </h2>
              <p className="mt-5 leading-7 text-slate-400">
                Get clear insights into your AI spending and make
                smarter decisions with data-driven recommendations.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-white/10 bg-[#111629] p-8 transition hover:-translate-y-1 hover:border-violet-400/40"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                      <Icon size={25} />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="mt-4 leading-7 text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="px-6 py-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              Simple process
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Three steps to smarter AI costs.
            </h2>

            <div className="mt-14 grid gap-8 text-left md:grid-cols-3">
              {[
                ["01", "Describe your workload", "Tell us which AI models you use and how much you spend."],
                ["02", "Analyze your usage", "Compare models, pricing and optimization opportunities."],
                ["03", "Discover your savings", "Get a clear report with recommendations and potential savings."],
              ].map(([number, title, description]) => (
                <div key={number} className="border-t border-violet-400/40 pt-6">
                  <span className="text-3xl font-bold text-violet-400">{number}</span>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="about" className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-600/20 to-blue-600/10 px-6 py-16 text-center md:px-16">
            <ShieldCheck className="mx-auto text-violet-300" size={42} />
            <h2 className="mt-6 text-3xl font-bold md:text-4xl">
              Your AI bill deserves a second look.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
              Find out whether your current models are costing more
              than they should.
            </p>
            <a
              href="#optimizer"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-4 font-semibold transition hover:bg-violet-500"
            >
              <Link to="/workload">Start optimizing</Link> <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>
            © 2026 TokenWise. Built for smarter AI spending.
          </p>
          <p>Independent cost analysis for AI developers.</p>
        </div>
      </footer>
    </div>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workload" element={<Workload />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
