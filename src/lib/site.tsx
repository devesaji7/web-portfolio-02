import { createContext, useContext } from "react";
import type { ThemePresetId } from "../../config/theme.config";
import { portfolioConfig } from "../../config/portfolio.config";

export interface SiteState {
  mode: "light" | "dark";
  preset: ThemePresetId;
  toggleMode: () => void;
  setPreset: (preset: ThemePresetId) => void;
  openPalette: () => void;
  openCredits: () => void;
}

export const SiteContext = createContext<SiteState | null>(null);

export const useSite = () => useContext(SiteContext)!;

export function navItems() {
  const { sections, experience } = portfolioConfig;
  return [
    { to: "/work", label: "Work", show: true },
    { to: "/brand-archive", label: "Archive", show: sections.enableBrandArchive && portfolioConfig.brandArchive.length > 0 },
    { to: "/process", label: "Process", show: sections.enableProcess },
    { to: "/journal", label: "Journal", show: sections.enableJournal },
    { to: "/about", label: "About", show: true },
    { to: "/resume", label: "Resume", show: portfolioConfig.identity.cvMode !== "hidden" && experience.length > 0 },
  ].filter((item) => item.show);
}
