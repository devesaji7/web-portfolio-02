import { portfolioConfig } from "../../../config/portfolio.config";
import { PageHead, Reveal } from "@/components/ui/Section";
import { processSteps } from "@/lib/process";

export default function ProcessPage() {
  return (
    <>
      <PageHead light="Four phases" title="Process" lead="Every phase ends with something you can hold, test or ship." image="studio" />
      <div className="wrap pt-12">
        {processSteps.map((step, i) => (
          <Reveal key={step.name}>
            <section className="grid md:grid-cols-[9rem_1fr_1.2fr]">
              <div className={`display flex items-center justify-center py-6 text-6xl ${i % 2 ? "bg-brand text-on-brand" : "bg-accent text-on-accent"}`}>0{i + 1}</div>
              <div className="border-b border-line p-5">
                <h2 className="display text-4xl">{step.name}</h2>
                <p className="mt-2 text-sm text-muted">{step.short}</p>
                <p className="mt-3 font-mono text-xs">{step.weeks}</p>
              </div>
              <ul className="border-b border-line p-5">
                {step.deliverables.map((d, n) => (
                  <li key={d} className="flex gap-3 border-b border-line py-2.5 text-sm last:border-0"><span className="font-mono text-xs text-muted">0{n + 1}</span>{d}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {portfolioConfig.pillars.map((p) => (
            <div key={p.title} className="border-t-4 border-accent pt-4">
              <h3 className="display text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
