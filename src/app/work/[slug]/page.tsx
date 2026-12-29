import { useState } from "react";
import { BeforeAfterSlider } from "@/components/engine/BeforeAfterSlider";
import { CritiqueCanvas } from "@/components/engine/CritiqueCanvas";
import { Swatches, TypeSpecimen } from "@/components/engine/DesignDNA";
import { Lightbox } from "@/components/engine/Lightbox";
import { ViewportStage } from "@/components/engine/ViewportStage";
import { isPhoneSource, Plate } from "@/components/mocks/Plate";
import { PhoneFrame } from "@/components/ui/Frames";
import type { Project } from "@/lib/content";
import { projects } from "@/lib/content";
import { activateOnKey } from "@/lib/hooks";

export default function CaseStudyPage({ project }: { project: Project }) {
  const [open, setOpen] = useState(-1);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const gallery = [
    { source: project.desktop, caption: `${project.title}, primary view` },
    { source: project.mobile, caption: `${project.title}, mobile view` },
    { source: project.beforeImage, caption: `${project.title}, before redesign` },
  ].filter((g) => g.source);
  return (
    <>
      <section className={`plate-${project.plate}`}>
        <div className="wrap py-12 md:py-16">
          <a href="#/work" className="text-sm font-bold underline">← All case studies</a>
          <p className="kicker mt-8">{project.category.join(" / ")}</p>
          <h1 className="display mt-2 max-w-4xl text-[clamp(2.6rem,7.5vw,5.8rem)] leading-[0.92] text-balance">{project.title}</h1>
          <p className="mt-4 max-w-2xl">{project.summary}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
            {[["Client", project.client], ["Year", project.year], ["Role", project.role], ["Outcome", project.impactMetric]].filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="border-b border-current/40 pb-1.5 font-bold">{k}</dt>
                <dd className="pt-1.5">{v}</dd>
              </div>
            ))}
          </dl>
          {project.liveUrl && <a className="btn btn-ink mt-6" href={project.liveUrl} target="_blank" rel="noreferrer noopener">Visit live site</a>}
        </div>
      </section>

      <div className="wrap space-y-14 pt-12">
        {project.beforeImage && project.afterImage && (
          <section>
            <h2 className="display mb-4 text-3xl">Before and after</h2>
            <BeforeAfterSlider beforeImage={project.beforeImage} afterImage={project.afterImage} title={project.title} />
          </section>
        )}
        {project.desktop.startsWith("screen:") && !isPhoneSource(project.desktop) && (
          <section>
            <h2 className="display mb-4 text-3xl">Device stage</h2>
            <ViewportStage desktop={project.desktop} mobile={project.mobile} title={project.title} />
          </section>
        )}
        {project.hotspots.length > 0 && (
          <section>
            <h2 className="display mb-1 text-3xl">Annotated critique</h2>
            <p className="mb-4 text-sm text-muted">Select a numbered pin to read the decision behind it.</p>
            {isPhoneSource(project.desktop) ? (
              <div className="mx-auto max-w-3xl">
                <CritiqueCanvas source={project.desktop} hotspots={project.hotspots} title={project.title} />
              </div>
            ) : (
              <CritiqueCanvas source={project.desktop} hotspots={project.hotspots} title={project.title} />
            )}
          </section>
        )}

        <section>
          <h2 className="display mb-4 text-3xl">Screens</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map((g, i) => (
              <div key={g.caption} role="button" tabIndex={0} aria-label={`Zoom ${g.caption}`} className="zoomable bg-surface p-3" onClick={() => setOpen(i)} onKeyDown={activateOnKey(() => setOpen(i))}>
                {isPhoneSource(g.source) ? (
                  <div className="mx-auto max-w-52"><PhoneFrame><Plate source={g.source} alt={g.caption} /></PhoneFrame></div>
                ) : (
                  <div className="aspect-[16/10]"><Plate source={g.source} alt={g.caption} /></div>
                )}
                <p className="mt-2 text-xs font-semibold">{g.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {project.palette.length > 0 && (
          <section className="space-y-5">
            <h2 className="display text-3xl">Design DNA</h2>
            <Swatches palette={project.palette} />
            <TypeSpecimen pairing={project.typographyPairing} spacing={project.spacing} />
          </section>
        )}

        {project.html && <div className="prose mx-auto" dangerouslySetInnerHTML={{ __html: project.html }} />}

        <a href={`#/work/${next.slug}`} className="flex flex-wrap items-center justify-between gap-3 bg-accent p-6 text-on-accent md:p-10">
          <span className="font-bold">Next case study</span>
          <span className="display text-3xl md:text-5xl">{next.title} →</span>
        </a>
      </div>
      <Lightbox items={gallery} index={open} onIndex={setOpen} onClose={() => setOpen(-1)} />
    </>
  );
}
