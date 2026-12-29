import { media } from "@/lib/media";
import { Reveal } from "../ui/Section";

const outcomes = [
  { value: "+38%", share: 38, title: "Checkout completion", note: "Harvest Supply, sample data", slug: "harvest-supply" },
  { value: "−41%", share: 41, title: "Time to reconcile", note: "Ledgerline pilot, sample data", slug: "ledgerline" },
  { value: "−22%", share: 22, title: "Booking questions", note: "Wayfare support, sample data", slug: "wayfare" },
  { value: "4 → 1", share: 75, title: "Design systems", note: "Unified across Ledgerline apps", slug: "ledgerline" },
];

export function Outcomes() {
  return (
    <section className="dark-photo mt-[var(--section)] text-white">
      <img src={media("towers")} alt="" loading="lazy" className="dark-photo-bg" />
      <div className="wrap relative py-16">
        <h2 className="display text-center text-[clamp(2rem,5vw,3.5rem)]">Objectives and achievement</h2>
        <div className="mx-auto mt-2 h-1 w-20 bg-accent" />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <Reveal key={o.title} delay={i * 80}>
              <a href={`#/work/${o.slug}`} className="block text-center">
                <span className="relative mx-auto block aspect-square w-full max-w-40">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#d7d9dc" strokeWidth="11" />
                    <circle cx="60" cy="60" r="50" fill="none" stroke="var(--accent)" strokeWidth="11" strokeDasharray={`${(o.share / 100) * 314} 314`} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold tabular-nums">{o.value}</span>
                </span>
                <span className="mt-4 block font-bold">{o.title}</span>
                <span className="block text-xs text-white/70">{o.note}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
