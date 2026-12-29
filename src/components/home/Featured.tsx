import { projects } from "@/lib/content";
import { CaseRow } from "../work/CaseRow";
import { SectionHead } from "../ui/Section";

export function Featured() {
  return (
    <section className="wrap pt-[var(--section)]">
      <SectionHead index="02" light="Effective product and brand" title="Featured case studies" aside={<a className="btn btn-ink" href="#/work">All work</a>} />
      {projects.filter((p) => p.featured).map((project, i) => (
        <CaseRow key={project.slug} project={project} index={i} />
      ))}
    </section>
  );
}
