import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  LockKeyhole,
  Mic2,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Timer,
  Waves,
} from 'lucide-react';
import { MetricCard } from '@/components/metric-card';
import { ScenarioCard } from '@/components/scenario-card';

const scenarios = [
  {
    category: 'FSBO',
    title: 'The defensive owner',
    description: 'Practice earning trust with a seller who believes agents add no real value.',
    difficulty: 'Intermediate objection chain',
  },
  {
    category: 'Expired',
    title: 'Burned by the last agent',
    description: 'Handle frustration, reset expectations, and lead with calm authority.',
    difficulty: 'High emotional realism',
  },
  {
    category: 'Commission',
    title: 'Will you cut it?',
    description: 'Isolate the real concern before defending value or racing into a discount.',
    difficulty: 'Precision language drill',
  },
];

const buildStack = [
  'Next.js + TypeScript frontend',
  'Supabase auth and Postgres database',
  'OpenAI Realtime API with gpt-realtime-2',
  'Responses API session evaluation',
  'Stripe subscriptions',
  'Vercel deployment',
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 focus-ring rounded-full">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-ink shadow-glow">
            <Waves className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display text-lg font-bold tracking-tight">Frameworks AI</p>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Voice Wins</p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-white/68 md:flex">
          <a className="transition hover:text-white" href="#training">Training</a>
          <a className="transition hover:text-white" href="#dashboard">Dashboard</a>
          <a className="transition hover:text-white" href="#stack">Stack</a>
        </nav>
        <a
          href="#sprint"
          className="focus-ring rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-bone"
        >
          Sprint 1 Preview
        </a>
      </header>

      <section id="top" className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-4 py-2 text-sm text-amber-100">
            <Sparkles className="h-4 w-4" />
            Sprint 1 foundation for the production coaching platform
          </div>
          <h1 className="mt-8 font-display text-5xl font-bold tracking-[-0.05em] text-white sm:text-7xl">
            Scripts are dead. <span className="text-ember">Your voice wins.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68">
            Frameworks AI trains real estate agents through live voice roleplay, realistic objections, and concise coaching feedback that turns every rep into measurable progress.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-4 font-semibold text-white shadow-glow transition hover:bg-blue-500" href="#training">
              Start voice training <ArrowRight className="h-5 w-5" />
            </a>
            <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-6 py-4 font-semibold text-white transition hover:bg-white/[0.1]" href="#dashboard">
              View dashboard preview
            </a>
          </div>
          <div className="mt-10 grid gap-3 text-sm text-white/58 sm:grid-cols-3">
            <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-ember" /> Realistic roleplay</p>
            <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-ember" /> Delivery feedback</p>
            <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-ember" /> Progress tracking</p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-cobalt/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/12 bg-white/[0.08] p-5 shadow-panel backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-ink/80 p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-white/50">Live scenario</p>
                  <h2 className="font-display text-2xl font-semibold">Commission objection</h2>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-red-500/12 px-3 py-2 text-sm text-red-100">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" /> Recording
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white/[0.07] p-4 text-sm leading-6 text-white/72">
                  “Another agent said they would do it for 1%. Why should I pay you more?”
                </div>
                <div className="ml-auto rounded-2xl bg-cobalt/25 p-4 text-sm leading-6 text-blue-50">
                  “Before we talk fee, can I ask what you need the commission decision to protect?”
                </div>
                <div className="rounded-2xl border border-ember/25 bg-ember/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">Coach note</p>
                  <p className="mt-2 text-sm leading-6 text-white/72">
                    Strong redirect. Next rep: slow the pace and let the question breathe before adding value language.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center text-sm">
                <div className="rounded-2xl bg-white/[0.06] p-3"><p className="text-white/45">Pace</p><p className="font-semibold">Good</p></div>
                <div className="rounded-2xl bg-white/[0.06] p-3"><p className="text-white/45">Control</p><p className="font-semibold">82%</p></div>
                <div className="rounded-2xl bg-white/[0.06] p-3"><p className="text-white/45">Fix</p><p className="font-semibold">Pause</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="training" className="border-y border-white/10 bg-white/[0.035] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">Training room</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">Voice-first reps, not chatbot homework.</h2>
            <p className="mt-4 text-white/62">The first build creates the product shell for live roleplay, scenario selection, transcript review, and the feedback loop that will later connect to the Realtime API.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <ScenarioCard {...scenarios[0]} />
            <ScenarioCard {...scenarios[1]} />
            <ScenarioCard {...scenarios[2]} />
          </div>
        </div>
      </section>

      <section id="dashboard" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">Dashboard</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">Keep the user’s progress up front.</h2>
            <p className="mt-4 text-white/62">The dashboard preview establishes the metrics that will eventually be populated by Supabase session records and OpenAI post-session evaluations.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricCard label="Training minutes" value="148" detail="Voice reps completed this month" />
            <MetricCard label="Average score" value="82%" detail="Across clarity, control, and close" />
            <MetricCard label="Best category" value="FSBO" detail="Highest confidence trend" />
            <MetricCard label="Priority fix" value="Pause" detail="Slow down before value statements" />
          </div>
        </div>
      </section>

      <section id="stack" className="bg-bone py-20 text-ink">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cobalt">Approved stack</p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">Built for the full product, not another stitched funnel.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {buildStack.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                  <ShieldCheck className="h-5 w-5 text-cobalt" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="sprint" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="flex gap-4">
              <Mic2 className="mt-1 h-7 w-7 text-ember" />
              <div><h3 className="font-display text-xl font-semibold">Voice module ready</h3><p className="mt-2 text-sm leading-6 text-white/60">UI shell prepared for realtime microphone, transcript, and coaching state.</p></div>
            </div>
            <div className="flex gap-4">
              <BarChart3 className="mt-1 h-7 w-7 text-ember" />
              <div><h3 className="font-display text-xl font-semibold">Progress visible</h3><p className="mt-2 text-sm leading-6 text-white/60">Dashboard cards define the first measurable training outcomes.</p></div>
            </div>
            <div className="flex gap-4">
              <LockKeyhole className="mt-1 h-7 w-7 text-ember" />
              <div><h3 className="font-display text-xl font-semibold">Backend planned</h3><p className="mt-2 text-sm leading-6 text-white/60">Environment placeholders are ready for Supabase, OpenAI, and Stripe.</p></div>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-white/50">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2"><Timer className="h-4 w-4" /> Sprint 2: auth + database</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2"><PlayCircle className="h-4 w-4" /> Sprint 3: realtime training room</span>
          </div>
        </div>
      </section>
    </main>
  );
}
