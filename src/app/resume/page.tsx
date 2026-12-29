import { portfolioConfig } from "../../../config/portfolio.config";
import { projects } from "@/lib/content";
import { media } from "@/lib/media";

export default function ResumePage() {
  const { identity, experience, capabilities, socials, sections, uses } = portfolioConfig;
  return (
    <div className="wrap max-w-4xl pt-8">
      {sections.enableResumePrint && identity.cvMode === "print" && (
        <div className="no-print mb-4 flex justify-end">
          <button className="btn btn-ink" onClick={() => window.print()}>Export / Print PDF</button>
        </div>
      )}
      <article className="cv bg-white p-6 text-[#161616] md:p-12">
        <header className="flex items-start justify-between gap-5 border-b-4 border-[#161616] pb-5">
          <div className="min-w-0">
            <h1 className="display text-4xl md:text-5xl">{identity.name}</h1>
            <p className="mt-1 font-bold">{identity.discipline}</p>
            <p className="mt-2 text-xs break-words">{identity.city} · {identity.email}</p>
            <p className="text-xs break-words">{Object.values(socials).filter(Boolean).map((s) => s.replace("https://", "")).join(" · ")}</p>
          </div>
          <img src={media(identity.portrait)} alt="" className="h-20 w-20 shrink-0 object-cover md:h-24 md:w-24" />
        </header>
        <h2 className="cv-h">Profile</h2>
        <p className="text-sm">{identity.statement}</p>
        <h2 className="cv-h">Experience</h2>
        {experience.map((e) => (
          <div key={e.period} className="mb-3 break-inside-avoid">
            <div className="flex flex-wrap justify-between gap-x-4 text-sm"><b>{e.role}, {e.studio}</b><span className="font-mono text-xs">{e.period}</span></div>
            <p className="text-sm">{e.scope}</p>
          </div>
        ))}
        <h2 className="cv-h">Selected projects</h2>
        {projects.slice(0, 4).map((p) => (
          <p key={p.slug} className="mb-1 text-sm"><b>{p.title}</b> ({p.year}). {p.impactMetric}</p>
        ))}
        <h2 className="cv-h">Skills</h2>
        {capabilities.map((c) => (
          <p key={c.id} className="mb-1 text-sm"><b>{c.title}:</b> {c.items.join(", ")}</p>
        ))}
        <h2 className="cv-h">Tools</h2>
        <p className="text-sm">{uses.flatMap((u) => u.items.map(([n]) => n)).join(", ")}</p>
      </article>
    </div>
  );
}
