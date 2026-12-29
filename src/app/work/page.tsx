import { useState } from "react";
import { CaseRow } from "@/components/work/CaseRow";
import { PageHead } from "@/components/ui/Section";
import { projects } from "@/lib/content";

const filters = ["All", "Product UX", "Brand Identity", "Design Systems", "Redesigns"];

export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const list = projects.filter((p) => filter === "All" || p.category.includes(filter));
  return (
    <>
      <PageHead light="Selected projects" title="Case studies" lead="Each study records the problem, the decisions, the interface and what changed afterwards." image="city" />
      <div className="wrap pt-10">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter case studies">
          {filters.map((f) => (
            <button key={f} className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <p className="mt-3 font-mono text-xs text-muted" aria-live="polite">{list.length} shown</p>
        <div className="mt-6">
          {list.map((p, i) => <CaseRow key={p.slug} project={p} index={i} />)}
        </div>
      </div>
    </>
  );
}
