import { media } from "@/lib/media";
import { processSteps } from "@/lib/process";

export function ProcessWave() {
  return (
    <section className="dark-photo mt-[var(--section)] text-white">
      <img src={media("towers")} alt="" loading="lazy" className="dark-photo-bg" />
      <div className="wrap relative py-16">
        <h2 className="display text-center text-[clamp(2rem,5vw,3.5rem)]">How a project runs</h2>
        <ol className="wave">
          {processSteps.map((step, i) => (
            <li key={step.name} className="wave-step" data-up={i % 2}>
              <div className="wave-node">
                <span className="display text-3xl">0{i + 1}</span>
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={step.icon} /></svg>
              </div>
              <div className="wave-text">
                <h3 className="text-lg font-extrabold">{step.name}</h3>
                <p className="text-xs text-white/75">{step.short}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center"><a href="#/process" className="btn btn-accent">See deliverables</a></div>
      </div>
    </section>
  );
}
