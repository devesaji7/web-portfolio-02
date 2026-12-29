import { useEffect, useState } from "react";
import { useDialog } from "@/lib/hooks";
import { isPhoneSource, Plate } from "../mocks/Plate";

export interface LightboxItem {
  source: string;
  caption: string;
}

export function Lightbox({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const open = index >= 0;
  const ref = useDialog(open, onClose);
  const [zoom, setZoom] = useState(false);
  const step = (dir: number) => {
    setZoom(false);
    onIndex((index + dir + items.length) % items.length);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (!open) return null;
  const item = items[index];
  const phone = isPhoneSource(item.source);
  const screen = item.source.startsWith("screen:");
  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={item.caption} className="fixed inset-0 z-[80] flex flex-col bg-[#0c0d0f] text-white">
      <div className="flex items-center justify-between gap-3 p-3">
        <p className="min-w-0 text-sm font-semibold">{item.caption} <span className="ml-2 font-mono text-xs opacity-60">{index + 1}/{items.length}</span></p>
        <div className="flex shrink-0 gap-1">
          <button className="lb-btn" onClick={() => setZoom(!zoom)}>{zoom ? "Fit" : "Zoom"}</button>
          <button className="lb-btn" onClick={onClose}>Close</button>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 overflow-auto p-3">
        <div
          className="m-auto shrink-0 bg-white"
          style={{
            width: phone ? `min(${zoom ? 640 : 340}px, ${zoom ? "150vw" : "90vw"}, ${zoom ? "200vh" : "36vh"})` : zoom ? "max(200vw, 1600px)" : "min(94vw, 120vh)",
            aspectRatio: phone ? "9 / 19" : screen ? "16 / 10" : undefined,
          }}
        >
          <Plate source={item.source} alt={item.caption} />
        </div>
      </div>
      <div className="flex justify-center gap-1 p-3">
        <button className="lb-btn" onClick={() => step(-1)}>Previous</button>
        <button className="lb-btn" onClick={() => step(1)}>Next</button>
      </div>
    </div>
  );
}
