import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current!;
    if (!("IntersectionObserver" in window) || node.getBoundingClientRect().top < window.innerHeight) return;
    node.classList.add("reveal");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("reveal-in");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHead({ index, light, title, aside }: { index: string; light: string; title: string; aside?: ReactNode }) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
      <div className="min-w-0">
        <div className="mb-3 flex items-center gap-2">
          <i className="h-3 w-3 bg-accent" />
          <i className="h-3 w-9 bg-accent" />
          <span className="font-mono text-xs text-muted">{index}</span>
        </div>
        <h2 className="title">
          <span className="title-light">{light}</span>
          <span className="display block">{title}</span>
        </h2>
      </div>
      {aside && <div className="max-w-sm text-sm text-muted">{aside}</div>}
    </div>
  );
}

export function PageHead({ light, title, lead, image = "towers" }: { light: string; title: string; lead: string; image?: string }) {
  return (
    <section className="page-head">
      <div className="wrap relative py-14 md:py-20">
        <p className="title-light !text-accent">{light}</p>
        <h1 className="display text-[clamp(2.8rem,9vw,6.5rem)]">{title}</h1>
        <p className="mt-4 max-w-xl text-sm opacity-85 md:text-base">{lead}</p>
        <div className="mt-6 flex gap-2" aria-hidden="true"><i className="h-3 w-6 bg-accent" /><i className="h-3 w-32 bg-accent" /></div>
      </div>
      <div className="page-head-art" aria-hidden="true">
        <img src={imageSource(image)} alt="" className="h-full w-full object-cover" />
      </div>
    </section>
  );
}

import { media as imageSource } from "@/lib/media";
