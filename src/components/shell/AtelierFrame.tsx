import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { getRhythm } from "@/lib/core/atelier-tokens";
import { useSite } from "@/lib/site";
import { CommandPalette } from "./CommandPalette";
import { CreditModal } from "./CreditModal";
import { FooterColophon } from "./FooterColophon";
import { Header } from "./Header";

const rhythm = getRhythm();

export function AtelierFrame({ path, palette, credits, onPalette, onCredits, children }: { path: string; palette: boolean; credits: boolean; onPalette: (v: boolean) => void; onCredits: (v: boolean) => void; children: ReactNode }) {
  const site = useSite();
  const [progress, setProgress] = useState(false);
  useEffect(() => setProgress(path.startsWith("/journal/")), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onPalette(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPalette]);

  const style = {
    "--header": `${rhythm.header}px`,
    "--gutter": `${rhythm.gutter}px`,
    "--section": `clamp(56px, 9vw, ${rhythm.section}px)`,
  } as CSSProperties;

  return (
    <div style={style} className="min-h-screen bg-bg text-ink" data-preset={site.preset}>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
      {progress && <div className="read-progress" />}
      <Header path={path} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <FooterColophon />
      <CommandPalette open={palette} onClose={() => onPalette(false)} />
      <CreditModal open={credits} onClose={() => onCredits(false)} />
    </div>
  );
}
