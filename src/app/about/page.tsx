import { portfolioConfig } from "../../../config/portfolio.config";
import { Capabilities } from "@/components/home/Capabilities";
import { ExperienceRows, Timeline } from "@/components/home/Career";
import { PageHead } from "@/components/ui/Section";
import { media } from "@/lib/media";

export default function AboutPage() {
  const { identity, pillars, experience } = portfolioConfig;
  return (
    <>
      <PageHead light="About" title={identity.name} lead={identity.headline} image="city" />
      <div className="wrap grid gap-10 pt-12 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div className="relative pr-6 pb-6">
          <div className="absolute inset-0 top-6 left-6 bg-accent" />
          <img src={media(identity.portrait)} alt={identity.name} className="relative aspect-square w-full object-cover" />
        </div>
        <div>
          <h2 className="display text-4xl">Our mission is yours</h2>
          <p className="mt-4 text-lg">{identity.statement}</p>
          <ol className="mt-6 space-y-5">
            {pillars.map((p, i) => (
              <li key={p.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-on-accent">{i + 1}</span>
                <div><b>{p.title}</b><p className="text-sm text-muted">{p.body}</p></div>
              </li>
            ))}
          </ol>
          <a className="btn btn-ink mt-7" href="#/uses">What is in the studio</a>
        </div>
      </div>
      <Capabilities />
      {experience.length > 0 && (
        <div className="wrap pt-[var(--section)]">
          <h2 className="display mb-8 text-4xl">Career</h2>
          <Timeline />
          <ExperienceRows />
        </div>
      )}
    </>
  );
}
