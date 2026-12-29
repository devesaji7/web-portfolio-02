import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMagnifyingGlass, faMoon, faSun, faXmark } from "@fortawesome/free-solid-svg-icons";
import { portfolioConfig } from "../../../config/portfolio.config";
import { themeConfig } from "../../../config/theme.config";
import { useDialog } from "@/lib/hooks";
import { navItems, useSite } from "@/lib/site";
import { Logo, Socials } from "../ui/Icons";

export function Header({ path }: { path: string }) {
  const site = useSite();
  const [drawer, setDrawer] = useState(false);
  const ref = useDialog(drawer, () => setDrawer(false));
  useEffect(() => setDrawer(false), [path]);
  const items = navItems();
  const active = (to: string) => path === to || path.startsWith(`${to}/`);
  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-bg" style={{ height: "var(--header)" }}>
      <div className="wrap flex h-full items-center justify-between gap-3">
        <a href="#/" className="flex min-w-0 items-center gap-2.5">
          <Logo className="h-8 w-8 shrink-0" />
          <span className="display truncate text-xl">{portfolioConfig.identity.name}</span>
        </a>
        <nav className="hidden h-full items-center gap-1 lg:flex" aria-label="Primary">
          {items.map((n) => (
            <a key={n.to} href={`#${n.to}`} className="tab" aria-current={active(n.to) ? "page" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <button className="icon-btn !w-auto gap-2 px-3" onClick={site.openPalette} aria-label="Open command palette">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <span className="hidden font-mono text-xs sm:inline">⌘K</span>
          </button>
          {themeConfig.allowModeSwitch && (
            <button className="icon-btn" onClick={site.toggleMode} aria-label={`Switch to ${site.mode === "light" ? "dark" : "light"} mode`}>
              <FontAwesomeIcon icon={site.mode === "light" ? faMoon : faSun} />
            </button>
          )}
          <a href="#/contact" className="btn btn-accent ml-1 hidden !min-h-9 !py-0 sm:inline-flex">Hire me</a>
          <button className="icon-btn lg:!hidden" onClick={() => setDrawer(true)} aria-label="Open menu">
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </div>
      {drawer && (
        <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Menu" className="drawer-in fixed inset-0 z-[70] flex h-dvh flex-col overflow-auto bg-brand p-5 text-on-brand">
          <div className="flex justify-end">
            <button className="icon-btn" onClick={() => setDrawer(false)} aria-label="Close menu">
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
          <nav className="mt-4 flex flex-col">
            {[{ to: "/", label: "Home" }, ...items, { to: "/contact", label: "Contact" }].map((n, i) => (
              <a key={n.to} href={`#${n.to}`} className="flex items-baseline gap-4 border-b border-white/15 py-3" onClick={() => setDrawer(false)}>
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-3xl">{n.label}</span>
              </a>
            ))}
          </nav>
          <Socials className="mt-6" />
        </div>
      )}
    </header>
  );
}
