import { PageHead } from "@/components/ui/Section";
import { essays } from "@/lib/content";
import { media } from "@/lib/media";

const day = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" });

export default function JournalPage() {
  const years = [...new Set(essays.map((e) => e.date.slice(0, 4)))];
  const featured = essays.filter((e) => e.featured && e.cover);
  return (
    <>
      <PageHead light="Notes from the studio" title="Journal" lead="Short essays on product decisions, identity and critique." image="poster" />
      <div className="wrap pt-12">
        {featured.map((e) => (
          <a key={e.slug} href={`#/journal/${e.slug}`} className="mb-12 grid bg-surface md:grid-cols-2">
            <img src={media(e.cover)} alt="" className="h-64 w-full object-cover md:h-full md:max-h-80" />
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p><mark className="hl text-xs font-bold">Featured essay</mark></p>
              <h2 className="display mt-3 text-3xl text-balance md:text-4xl">{e.title}</h2>
              <p className="mt-2 text-sm text-muted">{e.thesis}</p>
            </div>
          </a>
        ))}
        {years.map((year) => (
          <section key={year} className="grid gap-4 border-t-4 border-ink py-6 md:grid-cols-[10rem_1fr]">
            <h2 className="display text-5xl">{year}</h2>
            <ul>
              {essays.filter((e) => e.date.startsWith(year)).map((e, i) => (
                <li key={e.slug} className={i ? "border-t border-line" : ""}>
                  <a href={`#/journal/${e.slug}`} className="grid gap-1 py-4 sm:grid-cols-[4.5rem_1fr_auto_auto] sm:items-baseline sm:gap-5">
                    <span className="font-mono text-xs text-muted tabular-nums">{day(e.date)}</span>
                    <span className="min-w-0"><b className="block text-lg leading-snug">{e.title}</b><span className="text-sm text-muted">{e.thesis}</span></span>
                    <span><mark className="hl text-[11px] font-bold">{e.topic}</mark></span>
                    <span className="font-mono text-xs text-muted">{e.minutes} min</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
