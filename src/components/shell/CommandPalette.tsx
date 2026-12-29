import { useState } from "react";
import { portfolioConfig } from "../../../config/portfolio.config";
import { themeConfig, type ThemePresetId } from "../../../config/theme.config";
import { essays, projects } from "@/lib/content";
import { useCopy, useDialog } from "@/lib/hooks";
import { navItems, useSite } from "@/lib/site";

interface Command {
  label: string;
  group: string;
  run: () => void;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const site = useSite();
  const ref = useDialog(open, onClose);
  const { copy } = useCopy();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  if (!open) return null;

  const go = (to: string) => () => {
    window.location.hash = to;
    onClose();
  };
  const extra = ["/", "/contact", "/uses", ...(portfolioConfig.sections.enablePlayground ? ["/playground"] : [])];
  const commands: Command[] = [
    ...navItems().map((n) => ({ label: n.label, group: "Page", run: go(n.to) })),
    ...extra.map((to) => ({ label: to === "/" ? "Home" : to.slice(1).replace(/^\w/, (c) => c.toUpperCase()), group: "Page", run: go(to) })),
    ...projects.map((p) => ({ label: p.title, group: "Case study", run: go(`/work/${p.slug}`) })),
    ...(portfolioConfig.sections.enableJournal ? essays.map((e) => ({ label: e.title, group: "Essay", run: go(`/journal/${e.slug}`) })) : []),
    { label: "Copy email address", group: "Action", run: () => { copy(portfolioConfig.identity.email); onClose(); } },
    ...(themeConfig.allowModeSwitch ? [{ label: "Toggle light and dark", group: "Action", run: site.toggleMode }] : []),
    ...(themeConfig.allowPresetSwitch
      ? Object.entries(themeConfig.presets).map(([id, p]) => ({ label: `Theme: ${p.label}`, group: "Theme", run: () => site.setPreset(id as ThemePresetId) }))
      : []),
    { label: "Template Credits & Source", group: "Action", run: () => { onClose(); window.setTimeout(site.openCredits, 0); } },
  ];
  const results = commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(query.toLowerCase()));
  const index = Math.min(cursor, results.length - 1);

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-[#0b0d0e] p-3 pt-[8vh]" onClick={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Command palette" className="pop-in flex max-h-[80vh] w-full max-w-xl flex-col bg-bg text-ink" onClick={(e) => e.stopPropagation()}>
        <div className="h-1.5 bg-accent" />
        <input
          autoFocus
          value={query}
          placeholder="Search pages, work, actions"
          aria-label="Search commands"
          className="border-b border-line bg-transparent px-5 py-4 text-base outline-none"
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setCursor((index + 1) % results.length); }
            if (e.key === "ArrowUp") { e.preventDefault(); setCursor((index - 1 + results.length) % results.length); }
            if (e.key === "Enter") results[index]?.run();
          }}
        />
        <ul className="min-h-0 overflow-auto p-2">
          {results.map((c, i) => (
            <li key={c.group + c.label}>
              <button className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm font-semibold ${i === index ? "bg-accent text-on-accent" : ""}`} onMouseEnter={() => setCursor(i)} onClick={c.run} ref={(node) => { if (node && i === index) node.scrollIntoView({ block: "nearest" }); }}>
                <span className="min-w-0">{c.label}</span>
                <span className="shrink-0 font-mono text-[10px] uppercase opacity-60">{c.group}</span>
              </button>
            </li>
          ))}
          {!results.length && <li className="p-4 text-sm text-muted">Nothing matches that search.</li>}
        </ul>
      </div>
    </div>
  );
}
