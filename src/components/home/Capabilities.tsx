import { portfolioConfig } from "../../../config/portfolio.config";
import { Emblem } from "../ui/Icons";
import { Reveal, SectionHead } from "../ui/Section";

export function Capabilities() {
  return (
    <section className="wrap pt-[var(--section)]">
      <SectionHead index="03" light="What I am hired for" title="Craft and capabilities" aside="Four connected disciplines. Most engagements use at least two of them." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {portfolioConfig.capabilities.map((c, i) => (
          <Reveal key={c.id} delay={i * 70} className="flex">
            <div className={`flex w-full flex-col p-6 ${["bg-brand text-on-brand", "bg-surface", "bg-accent text-on-accent", "bg-[#141517] text-white"][i % 4]}`}>
              <div className="flex items-start justify-between">
                <Emblem kind={c.id} />
                <span className="font-mono text-xs opacity-60">0{i + 1}</span>
              </div>
              <h3 className="display mt-8 min-h-[2em] text-2xl leading-none text-balance">{c.title}</h3>
              <ul className="mt-4">
                {c.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 border-t border-current/20 py-2.5 font-mono text-xs">
                    <i className="h-1.5 w-1.5 shrink-0 bg-current" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
