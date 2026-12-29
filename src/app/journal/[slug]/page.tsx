import { useEffect } from "react";
import { essays, type Essay } from "@/lib/content";

export default function EssayPage({ essay }: { essay: Essay }) {
  const at = essays.indexOf(essay);
  const newer = essays[at - 1];
  const older = essays[at + 1];

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const bar = document.querySelector<HTMLElement>(".read-progress");
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const timer = window.setTimeout(update, 0);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", update);
    };
  }, [essay]);

  return (
    <div className="wrap grid gap-12 pt-12 lg:grid-cols-[minmax(0,1fr)_14rem]">
      <article className="mx-auto w-full max-w-[67ch] min-w-0">
        <a href="#/journal" className="text-sm font-bold underline">← Journal</a>
        <h1 className="display mt-6 text-[clamp(2.3rem,6vw,4.2rem)] leading-[0.95] text-balance">{essay.title}</h1>
        <p className="title-light mt-3 !text-xl">{essay.thesis}</p>
        <p className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <time dateTime={essay.date}>{essay.date}</time>
          <span>{essay.minutes} min read</span>
          <mark className="hl font-bold">{essay.topic}</mark>
        </p>
        <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: essay.html }} />
        <nav className="mt-12 grid gap-px sm:grid-cols-2" aria-label="More essays">
          {older && <a href={`#/journal/${older.slug}`} className="bg-surface p-5"><span className="kicker">Previous</span><b className="mt-1 block">{older.title}</b></a>}
          {newer && <a href={`#/journal/${newer.slug}`} className="bg-accent p-5 text-on-accent sm:col-start-2"><span className="kicker">Next</span><b className="mt-1 block">{newer.title}</b></a>}
        </nav>
      </article>
      {essay.headings.length > 0 && (
        <aside className="hidden lg:block">
          <nav className="sticky top-24 border-l-4 border-accent pl-4" aria-label="Table of contents">
            <p className="kicker mb-2">Contents</p>
            {essay.headings.map((h) => (
              <button key={h.id} className="block py-1.5 text-left text-sm" onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })}>{h.text}</button>
            ))}
          </nav>
        </aside>
      )}
    </div>
  );
}
