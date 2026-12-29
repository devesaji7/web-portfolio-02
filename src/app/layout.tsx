import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { portfolioConfig } from "../../config/portfolio.config";
import { seoConfig } from "../../config/seo.config";
import { themeConfig, type ThemePresetId } from "../../config/theme.config";
import { AtelierFrame } from "@/components/shell/AtelierFrame";
import { readCredit } from "@/lib/core/atelier-tokens";
import { projects } from "@/lib/content";
import { SiteContext } from "@/lib/site";

function stored(key: string, fallback: string) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}

export function RootLayout({ path, title, children }: { path: string; title: string; children: ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">(() => (themeConfig.allowModeSwitch ? (stored("mode", themeConfig.defaultMode) as "light" | "dark") : themeConfig.defaultMode));
  const [preset, setPresetState] = useState<ThemePresetId>(() => {
    const value = stored("preset", themeConfig.defaultPreset) as ThemePresetId;
    return themeConfig.allowPresetSwitch && themeConfig.presets[value] ? value : themeConfig.defaultPreset;
  });
  const [palette, setPalette] = useState(false);
  const [credits, setCredits] = useState(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const tokens = themeConfig.presets[preset][mode];
    for (const [name, value] of Object.entries(tokens)) {
      root.style.setProperty(`--${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, value);
    }
    root.style.setProperty("--radius", themeConfig.geometry.radius);
    root.style.setProperty("--device-radius", themeConfig.geometry.deviceRadius);
    root.style.setProperty("--max", themeConfig.geometry.maxWidth);
    root.style.colorScheme = mode;
    remember("mode", mode);
    remember("preset", preset);
  }, [mode, preset]);

  useEffect(() => {
    document.title = title ? seoConfig.titleTemplate.replace("%s", title) : seoConfig.defaultTitle;
  }, [title]);

  useEffect(() => {
    const { identity, socials } = portfolioConfig;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: identity.name,
      jobTitle: identity.discipline,
      url: seoConfig.siteUrl,
      knowsAbout: seoConfig.knowsAbout,
      sameAs: Object.values(socials).filter(Boolean),
      subjectOf: projects.map((p) => ({ "@type": "CreativeWork", name: p.title, abstract: p.summary, creator: identity.name })),
    });
    script.dataset.template = readCredit().template;
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  const openPalette = useCallback((value: boolean) => setPalette(value), []);

  return (
    <SiteContext.Provider
      value={{
        mode,
        preset,
        toggleMode: () => setMode((m) => (m === "light" ? "dark" : "light")),
        setPreset: setPresetState,
        openPalette: () => setPalette(true),
        openCredits: () => setCredits(true),
      }}
    >
      <AtelierFrame path={path} palette={palette} credits={credits} onPalette={openPalette} onCredits={setCredits}>
        {children}
      </AtelierFrame>
    </SiteContext.Provider>
  );
}
