import { portfolioConfig } from "../../../config/portfolio.config";
import { media } from "@/lib/media";
import { Reveal, SectionHead } from "../ui/Section";

export function ArchiveStrip() {
  const items = portfolioConfig.brandArchive.slice(0, 4);
  if (!items.length || !portfolioConfig.sections.enableBrandArchive) return null;
  return (
    <section className="wrap pt-[var(--section)]">
      <SectionHead index="04" light="Identity, print and objects" title="Brand archive" aside={<a className="btn btn-ink" href="#/brand-archive">Open the full archive</a>} />
      <Reveal>
        <div className="mosaic">
          {items.map((item, i) => (
            <a key={item.id} href="#/brand-archive" className={`mosaic-item ${i === 1 ? "duotone" : i === 3 ? "mono-photo" : ""}`}>
              <img src={media(item.image)} alt={item.title} loading="lazy" />
              <span className="mosaic-label">{item.title}</span>
            </a>
          ))}
          <div className="mosaic-block bg-accent text-on-accent"><span className="display text-3xl">Marks that survive small sizes</span></div>
        </div>
      </Reveal>
    </section>
  );
}
