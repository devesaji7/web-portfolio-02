import { portfolioConfig } from "../../../config/portfolio.config";
import { Reveal, SectionHead } from "../ui/Section";

export function Timeline() {
  const items = [...portfolioConfig.experience].reverse();
  return (
    <div className="timeline" aria-hidden="true">
      {items.map((e, i) => (
        <div key={e.year} className="min-w-0 text-center">
          <svg viewBox="0 0 60 66" className="mx-auto w-12">
            <path d="M30 2 56 17v32L30 64 4 49V17z" fill="none" stroke={i === items.length - 1 ? "var(--accent)" : "currentColor"} strokeWidth="4" />
            <text x="30" y="39" textAnchor="middle" fontSize="18" fontWeight="800" fill="currentColor">{i + 1}</text>
          </svg>
          <div className="mx-auto h-5 w-px bg-current opacity-40" />
          <div className={`py-2 font-mono text-sm font-bold ${i % 2 ? "bg-accent text-on-accent" : "bg-brand text-on-brand"}`}>{e.year}</div>
          <p className="mt-2 text-xs font-bold">{e.studio}</p>
        </div>
      ))}
    </div>
  );
}

export function ExperienceRows() {
  return (
    <div>
      {portfolioConfig.experience.map((e) => (
        <div key={e.period} className="grid gap-1 border-t border-line py-5 md:grid-cols-[11rem_1fr_1.3fr] md:gap-6">
          <p className="font-mono text-xs text-muted tabular-nums">{e.period}</p>
          <p className="font-bold">{e.role} <span className="text-link">@ {e.studio}</span></p>
          <p className="text-sm text-muted">{e.scope}</p>
        </div>
      ))}
    </div>
  );
}

export function Career() {
  const { experience, testimonials } = portfolioConfig;
  if (!experience.length) return null;
  return (
    <section className="wrap pt-[var(--section)]">
      <SectionHead index="05" light="Where the work happened" title="Experience timeline" />
      <Reveal><Timeline /></Reveal>
      <ExperienceRows />
      {testimonials.length > 0 && (
        <div className="mt-12 grid gap-px md:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`p-7 md:p-9 ${i % 2 ? "bg-accent text-on-accent" : "bg-brand text-on-brand"}`}>
              <svg viewBox="0 0 32 24" className="h-6 w-8" fill="currentColor" aria-hidden="true"><path d="M0 24V12C0 5 4 1 12 0v6c-3 1-5 3-5 6h5v12zm18 0V12c0-7 4-11 12-12v6c-3 1-5 3-5 6h5v12z" /></svg>
              <blockquote className="mt-4 text-lg font-semibold text-balance">{t.quote}</blockquote>
              <figcaption className="mt-4 text-sm"><b>{t.name}</b><span className="block opacity-75">{t.title}</span></figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
