import { themeConfig } from "../../../config/theme.config";
import { useSite } from "@/lib/site";
import { CoreStage } from "../three/CoreStage";

const stats = [
  { value: "4px", label: "Base grid", note: "Every space and size is a multiple." },
  { value: "1.250", label: "Type scale", note: "Major third, from caption to display." },
  { value: "12", label: "Columns", note: "One layout grid from tablet upward." },
  { value: "4.5:1", label: "Minimum contrast", note: "Body text meets WCAG AA." },
];

export function SystemCore() {
  const { preset, mode } = useSite();
  const tokens = themeConfig.presets[preset][mode];
  return (
    <section className="core-sky mt-[var(--section)] overflow-hidden">
      <div className="wrap py-12">
        <div className="relative">
          <p className="core-word" aria-hidden="true">SYSTEM</p>
          <div className="relative grid grid-cols-2 gap-4 md:grid-cols-[1fr_2.4fr_1fr] md:items-center">
            <div className="relative order-first col-span-2 h-[320px] md:order-none md:col-span-1 md:col-start-2 md:row-span-2 md:row-start-1 md:h-[460px]">
              <CoreStage brand={tokens.brand} accent={tokens.accent} />
            </div>
            {stats.map((s, i) => (
              <div key={s.label} className={`min-w-0 ${i % 2 ? "md:col-start-3 md:text-right" : "md:col-start-1"} ${i < 2 ? "md:row-start-1" : "md:row-start-2"}`}>
                <p className="text-5xl font-extrabold tracking-tight text-link tabular-nums">{s.value}</p>
                <p className="font-bold">{s.label}</p>
                <p className="text-xs text-muted">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center">
          <h2 className="display text-3xl">The engine under every screen</h2>
          <a href="#/playground" className="btn btn-ink mt-4">Test the tokens in the lab</a>
        </div>
      </div>
    </section>
  );
}
