import { useState } from "react";
import { portfolioConfig } from "../../../config/portfolio.config";
import { Lightbox } from "@/components/engine/Lightbox";
import { PageHead } from "@/components/ui/Section";
import { useCopy } from "@/lib/hooks";
import { media } from "@/lib/media";

export default function BrandArchivePage() {
  const all = portfolioConfig.brandArchive;
  const [kind, setKind] = useState("All");
  const [open, setOpen] = useState(-1);
  const { copied, copy } = useCopy();
  const list = all.filter((i) => kind === "All" || i.kind === kind);
  return (
    <>
      <PageHead light="Logos, posters, packaging" title="Brand archive" lead="Standalone identity work. Select a plate to zoom, select a chip to copy its value." image="poster" />
      <div className="wrap pt-10">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by type">
          {["All", ...new Set(all.map((i) => i.kind))].map((k) => (
            <button key={k} className="tab" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>
          ))}
        </div>
        <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {list.map((item, i) => (
            <figure key={item.id} className="mb-10 break-inside-avoid">
              <button className="zoomable block w-full" onClick={() => setOpen(i)} aria-label={`Zoom ${item.title}`}>
                <img src={media(item.image)} alt={item.title} loading="lazy" className="w-full" />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="display text-xl">{item.title}</span>
                <span className="shrink-0 font-mono text-[11px] text-muted">{item.kind} · {item.year}</span>
              </figcaption>
              <div className="mt-2 flex flex-wrap gap-px">
                {item.swatches.map(([name, hex, pantone]) => (
                  <button key={hex + name} onClick={() => copy(hex)} className="flex min-w-24 flex-1 items-center gap-2 bg-surface p-2 text-left" aria-label={`Copy ${name} ${hex}`}>
                    <i className="h-8 w-8 shrink-0" style={{ background: hex }} />
                    <span className="min-w-0 font-mono text-[10px] leading-tight">{copied === hex ? "Copied" : hex}<br /><span className="text-muted">{pantone}</span></span>
                  </button>
                ))}
              </div>
            </figure>
          ))}
        </div>
      </div>
      <Lightbox items={list.map((i) => ({ source: i.image, caption: i.title }))} index={open} onIndex={setOpen} onClose={() => setOpen(-1)} />
    </>
  );
}
