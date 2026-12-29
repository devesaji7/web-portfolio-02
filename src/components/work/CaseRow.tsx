import type { Project } from "@/lib/content";
import { BeforeAfterSlider } from "../engine/BeforeAfterSlider";
import { Swatches } from "../engine/DesignDNA";
import { ViewportStage } from "../engine/ViewportStage";
import { isPhoneSource, Plate } from "../mocks/Plate";
import { PhoneFrame } from "../ui/Frames";
import { Reveal } from "../ui/Section";

export function ProjectVisual({ project }: { project: Project }) {
  if (project.beforeImage && project.afterImage) return <BeforeAfterSlider beforeImage={project.beforeImage} afterImage={project.afterImage} title={project.title} />;
  if (isPhoneSource(project.desktop)) {
    return (
      <div className={`plate-${project.plate} flex justify-center gap-4 overflow-hidden px-4 pt-8`}>
        {[project.mobile, project.desktop].filter(Boolean).map((source, i) => (
          <div key={source} className={`w-[42%] max-w-60 ${i ? "mt-10" : "mb-[-18%]"}`}>
            <PhoneFrame><Plate source={source} alt={`${project.title} screen`} /></PhoneFrame>
          </div>
        ))}
      </div>
    );
  }
  if (!project.desktop.startsWith("screen:")) {
    return <div className="aspect-[4/3] overflow-hidden"><Plate source={project.desktop} alt={project.title} /></div>;
  }
  return <ViewportStage desktop={project.desktop} mobile={project.mobile} title={project.title} />;
}

export function CaseRow({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal>
      <article className="grid gap-6 border-t border-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-10">
        <div className={`min-w-0 ${index % 2 ? "lg:order-2" : ""}`}>
          <p className="display text-6xl text-muted/40">{String(index + 1).padStart(2, "0")}</p>
          <p className="kicker mt-3">{project.category.join(" / ")}</p>
          <h3 className="display mt-2 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[0.95] text-balance">{project.title}</h3>
          <p className="mt-2 font-mono text-xs text-muted">{[project.client, project.year, project.role].filter(Boolean).join(" · ")}</p>
          <p className="mt-4 text-sm text-muted">{project.summary}</p>
          {project.impactMetric && <p className="mt-5"><mark className="hl text-lg font-extrabold">{project.impactMetric}</mark></p>}
          <div className="mt-5"><Swatches palette={project.palette} /></div>
          <a href={`#/work/${project.slug}`} className="btn btn-ink mt-6">Inspect Case Study <span aria-hidden="true">→</span></a>
        </div>
        <div className="min-w-0">
          <ProjectVisual project={project} />
          {project.beforeImage && project.mobile && (
            <p className="mt-2 text-right font-mono text-[11px] text-muted">Drag, swipe or use arrow keys to compare</p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
