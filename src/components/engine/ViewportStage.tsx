import { useState } from "react";
import { Plate } from "../mocks/Plate";
import { BrowserFrame, PhoneFrame } from "../ui/Frames";

type Mode = "desktop" | "mobile" | "grid";

export function ViewportStage({ desktop, mobile, title }: { desktop: string; mobile: string; title: string }) {
  const [mode, setMode] = useState<Mode>("desktop");
  const modes: { id: Mode; label: string }[] = [
    { id: "desktop", label: "Desktop" },
    ...(mobile ? [{ id: "mobile" as Mode, label: "Mobile" }] : []),
    { id: "grid", label: "Grid Spec" },
  ];
  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap gap-1" role="group" aria-label="Viewport">
        {modes.map((m) => (
          <button key={m.id} className="tab" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      <div className="relative">
        <div className={mode === "mobile" ? "invisible" : ""}>
          <BrowserFrame url={title}>
            <div className="relative h-full w-full">
              <Plate source={desktop} alt={`${title} desktop screen`} />
              {mode === "grid" && (
                <div className="pointer-events-none absolute inset-0 fade-in">
                  <div className="grid h-full grid-cols-12 gap-[1.2%] px-[3%]">
                    {Array.from({ length: 12 }, (_, i) => (
                      <div key={i} className="border-x border-[#ff2d78] bg-[#ff2d78]/15 text-center font-mono text-[8px] text-[#b00050]">{i + 1}</div>
                    ))}
                  </div>
                  <div className="ruler-x" />
                  <div className="ruler-y" />
                </div>
              )}
            </div>
          </BrowserFrame>
        </div>
        {mode === "mobile" && (
          <div className="fade-in absolute inset-0 flex items-center justify-center bg-brand">
            <div className="h-[94%]" style={{ aspectRatio: "9 / 19" }}>
              <PhoneFrame className="w-full">
                <Plate source={mobile} alt={`${title} mobile screen`} />
              </PhoneFrame>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
