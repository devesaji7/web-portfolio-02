import { bestPair, contrast, rating } from "@/lib/color";
import { useCopy } from "@/lib/hooks";

export function Swatches({ palette }: { palette: string[] }) {
  const { copied, copy } = useCopy();
  if (!palette.length) return null;
  return (
    <div className="flex flex-wrap" role="group" aria-label="Color palette">
      {palette.map((hex) => {
        const pair = bestPair(hex, palette);
        const ratio = contrast(hex, pair);
        return (
          <button key={hex} onClick={() => copy(hex)} className="swatch" style={{ background: hex, color: pair }} aria-label={`Copy ${hex}, contrast ${ratio.toFixed(1)} ${rating(ratio)}`}>
            <span className="font-mono text-[11px] font-bold">{copied === hex ? "Copied" : hex.toUpperCase()}</span>
            <span className="font-mono text-[10px]">{ratio.toFixed(1)} {rating(ratio)}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TypeSpecimen({ pairing, spacing }: { pairing: [string, string]; spacing: number[] }) {
  return (
    <div className="grid gap-6 border-t border-line pt-5 sm:grid-cols-[1.4fr_1fr]">
      <div className="min-w-0">
        <p className="text-4xl font-extrabold break-words" style={{ fontFamily: `'${pairing[0]}', 'Plus Jakarta Sans Variable', sans-serif` }}>Aa Bb Cc 0123</p>
        <p className="mt-1 text-sm text-muted" style={{ fontFamily: `'${pairing[1]}', 'Plus Jakarta Sans Variable', sans-serif` }}>The quick brown fox reviews the checkout.</p>
        <p className="mt-2 font-mono text-[11px]">{pairing[0]} / {pairing[1]}</p>
      </div>
      <div>
        <p className="kicker mb-2">Spacing tokens</p>
        <div className="flex flex-wrap items-end gap-3">
          {spacing.map((s) => (
            <div key={s} className="text-center">
              <div className="mx-auto bg-accent" style={{ width: s, height: s }} />
              <span className="font-mono text-[10px]">{s}px</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
