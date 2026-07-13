import { ArrowUpRight } from 'lucide-react';

type ScenarioCardProps = {
  category: string;
  title: string;
  description: string;
  difficulty: string;
};

export function ScenarioCard({ category, title, description, difficulty }: ScenarioCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/[0.055] p-6 transition hover:-translate-y-1 hover:border-ember/50 hover:bg-white/[0.08]">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-cobalt/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
          {category}
        </span>
        <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:text-ember" />
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-white/62">{description}</p>
      <p className="mt-5 text-sm font-medium text-ember">{difficulty}</p>
    </article>
  );
}
