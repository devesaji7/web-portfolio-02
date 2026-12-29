import type { CSSProperties, ReactNode } from "react";
import { media } from "@/lib/media";

export function Surface({ kind, className = "", style, children }: { kind: "phone" | "desktop"; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className="h-full w-full overflow-hidden" style={{ containerType: "inline-size" }} aria-hidden="true">
      <div className={`flex h-full w-full flex-col overflow-hidden leading-tight ${className}`} style={{ fontSize: kind === "phone" ? "4.6cqw" : "1.55cqw", ...style }}>
        {children}
      </div>
    </div>
  );
}

export function Photo({ id, className = "", position = "center" }: { id: string; className?: string; position?: string }) {
  return <img src={media(id)} alt="" loading="lazy" decoding="async" className={`object-cover ${className}`} style={{ objectPosition: position }} />;
}

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className="flex shrink-0 items-center justify-between px-[1.6em] pt-[0.9em] pb-[0.5em] text-[0.75em] font-bold" style={{ color: light ? "#fff" : "#111" }}>
      <span>9:41</span>
      <span className="flex items-end gap-[0.2em]">
        <i className="block h-[0.45em] w-[0.22em] bg-current" />
        <i className="block h-[0.65em] w-[0.22em] bg-current" />
        <i className="block h-[0.85em] w-[0.22em] bg-current" />
        <i className="ml-[0.4em] block h-[0.8em] w-[1.6em] rounded-[0.2em] bg-current" />
      </span>
    </div>
  );
}

export function Chip({ children, bg, fg, className = "" }: { children: ReactNode; bg: string; fg: string; className?: string }) {
  return (
    <span className={`inline-block shrink-0 rounded-full px-[0.9em] py-[0.45em] text-[0.78em] font-semibold ${className}`} style={{ background: bg, color: fg }}>
      {children}
    </span>
  );
}
