import { useState } from "react";
import { PageHead } from "@/components/ui/Section";
import { contrast, rating } from "@/lib/color";

const curves = [
  { name: "Enter", value: "cubic-bezier(0.16, 1, 0.3, 1)" },
  { name: "Standard", value: "cubic-bezier(0.4, 0, 0.2, 1)" },
  { name: "Overshoot", value: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  { name: "Linear", value: "linear" },
];

export default function PlaygroundPage() {
  const [fg, setFg] = useState("#0f2b37");
  const [bg, setBg] = useState("#ffb000");
  const [ratio, setRatio] = useState(1.25);
  const [curve, setCurve] = useState(0);
  const [duration, setDuration] = useState(400);
  const [run, setRun] = useState(false);
  const score = contrast(fg, bg);
  return (
    <>
      <PageHead light="Interactive craft lab" title="Playground" lead="Test contrast, type scale, elevation and motion with the same rules used in client systems." image="studio" />
      <div className="wrap space-y-16 pt-12">
        <section className="grid lg:grid-cols-[1fr_1.4fr]">
          <div className="bg-surface p-6">
            <h2 className="display text-3xl">Contrast checker</h2>
            {([["Foreground", fg, setFg], ["Background", bg, setBg]] as const).map(([label, value, set]) => (
              <label key={label} className="mt-5 flex items-center gap-3 text-sm font-bold">
                <input type="color" value={value} onChange={(e) => set(e.target.value)} className="h-11 w-16 cursor-pointer" />
                {label}
                <span className="ml-auto font-mono text-xs">{value.toUpperCase()}</span>
              </label>
            ))}
            <button className="btn btn-ink mt-6" onClick={() => { setFg(bg); setBg(fg); }}>Swap colors</button>
          </div>
          <div className="min-w-0 p-6 md:p-10" style={{ background: bg, color: fg }}>
            <p className="text-6xl font-extrabold tabular-nums">{score.toFixed(2)}:1</p>
            <p className="mt-1 text-xl font-bold">Normal text: {score >= 7 ? "AAA" : score >= 4.5 ? "AA" : "Fail"} · Large text: {rating(score) === "Fail" ? "Fail" : score >= 4.5 ? "AAA" : "AA"}</p>
            <p className="mt-6 max-w-md">A label that cannot be read in sunlight is not a label. Body copy at this size needs at least 4.5:1.</p>
          </div>
        </section>

        <section>
          <h2 className="display text-3xl">Type scale</h2>
          <div className="mt-3 flex flex-wrap gap-1">
            {[[1.2, "1.200 Minor Third"], [1.25, "1.250 Major Third"], [1.333, "1.333 Perfect Fourth"]].map(([v, label]) => (
              <button key={label} className="tab" aria-pressed={ratio === v} onClick={() => setRatio(v as number)}>{label}</button>
            ))}
          </div>
          <div className="mt-5">
            {[5, 4, 3, 2, 1, 0].map((step) => (
              <div key={step} className="flex items-baseline gap-4 border-t border-line py-2">
                <span className="w-16 shrink-0 font-mono text-xs text-muted tabular-nums">{(16 * ratio ** step).toFixed(1)}px</span>
                <span className="min-w-0 truncate font-extrabold" style={{ fontSize: `min(${16 * ratio ** step}px, 11vw)` }}>Decide, then decorate</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="display text-3xl">Elevation</h2>
          <div className="mt-5 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[["0 0 0 1px rgb(0 0 0/.12)", "Resting"], ["0 2px 6px rgb(0 0 0/.18)", "Raised"], ["0 8px 20px rgb(0 0 0/.18)", "Menu"], ["0 20px 40px rgb(0 0 0/.22)", "Dialog"]].map(([shadow, name], i) => (
              <div key={name} className="flex h-28 flex-col justify-end bg-white p-3 text-[#111]" style={{ boxShadow: shadow }}>
                <b>{name}</b>
                <span className="font-mono text-[10px]">level {i}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="display text-3xl">Motion timing</h2>
          <div className="mt-3 flex flex-wrap gap-1">
            {curves.map((c, i) => <button key={c.name} className="tab" aria-pressed={curve === i} onClick={() => setCurve(i)}>{c.name}</button>)}
          </div>
          <label className="mt-4 flex flex-wrap items-center gap-3 text-sm font-bold">
            Duration <span className="font-mono tabular-nums">{duration}ms</span>
            <input type="range" min={100} max={1200} step={50} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-56 max-w-full accent-[var(--accent)]" />
          </label>
          <div className="mt-4 bg-brand p-4">
            <div style={{ transform: `translate3d(${run ? "calc(100% - 3.5rem)" : "0px"},0,0)`, transition: `transform ${duration}ms ${curves[curve].value}` }}>
              <div className="h-14 w-14 bg-accent" />
            </div>
          </div>
          <p className="mt-2 font-mono text-xs text-muted">{curves[curve].value}</p>
          <button className="btn btn-ink mt-3" onClick={() => setRun(!run)}>Play</button>
        </section>
      </div>
    </>
  );
}
