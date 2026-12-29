import { useState } from "react";
import type { Hotspot } from "@/lib/content";
import { isPhoneSource, Plate } from "../mocks/Plate";
import { PhoneFrame } from "../ui/Frames";

export function CritiqueCanvas({ source, hotspots, title }: { source: string; hotspots: Hotspot[]; title: string }) {
  const [active, setActive] = useState(-1);
  const spot = hotspots[active];
  return (
    <div className="min-w-0" onKeyDown={(e) => e.key === "Escape" && setActive(-1)}>
      <div className={isPhoneSource(source) ? "flex justify-center bg-surface py-6" : ""}>
        <div className={isPhoneSource(source) ? "relative w-[min(300px,78%)]" : "relative aspect-[16/10] bg-surface"}>
          {isPhoneSource(source) ? (
            <PhoneFrame>
              <Plate source={source} alt={`${title} annotated screen`} />
            </PhoneFrame>
          ) : (
            <Plate source={source} alt={`${title} annotated screen`} />
          )}
          {hotspots.map((h, i) => (
            <button key={h.label} className="pin" style={{ left: `${h.x}%`, top: `${h.y}%` }} aria-pressed={active === i} aria-label={`Note ${i + 1}: ${h.label}`} onClick={() => setActive(active === i ? -1 : i)}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-0 bg-brand p-5 text-on-brand" aria-live="polite">
        {spot ? (
          <div key={active} className="fade-in grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="display text-2xl">{active + 1}. {spot.label}</p>
              <p className="mt-1 max-w-xl text-sm opacity-85">{spot.rationale}</p>
            </div>
            <p className="justify-self-start bg-accent px-3 py-1.5 text-xs font-bold text-on-accent">{spot.impact}</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {hotspots.map((h, i) => (
              <button key={h.label} className="bg-white/10 px-3 py-2 text-left text-xs font-semibold" onClick={() => setActive(i)}>
                <span className="mr-2 bg-accent px-1.5 font-mono text-on-accent">{i + 1}</span>
                {h.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
