import { useRef, useState } from "react";
import { Plate } from "../mocks/Plate";

export function BeforeAfterSlider({ beforeImage, afterImage, title }: { beforeImage: string; afterImage: string; title: string }) {
  const [split, setSplit] = useState(50);
  const stage = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const box = stage.current!.getBoundingClientRect();
    setSplit(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };

  return (
    <div
      ref={stage}
      className="compare aspect-[16/10]"
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(split)}
      aria-valuetext={`${Math.round(split)} percent before`}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        setSplit((v) => Math.min(100, Math.max(0, v + (e.key === "ArrowLeft" ? -5 : 5))));
      }}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Plate source={afterImage} alt={`${title} after redesign`} />
      <div className="absolute inset-0 overflow-hidden" style={{ transform: `translate3d(${split - 100}%,0,0)` }}>
        <div className="absolute inset-0" style={{ transform: `translate3d(${100 - split}%,0,0)` }}>
          <Plate source={beforeImage} alt={`${title} before redesign`} />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ transform: `translate3d(${split}%,0,0)` }}>
        <div className="absolute inset-y-0 left-0 w-[3px] -translate-x-1/2 bg-accent" />
        <div className="absolute top-1/2 left-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-accent text-on-accent">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
        </div>
      </div>
      <span className="pill-mono absolute bottom-3 left-3 bg-[#111] text-white">Before</span>
      <span className="pill-mono absolute right-3 bottom-3 bg-accent text-on-accent">After</span>
    </div>
  );
}
