export type ThemePresetId = "deck" | "skyline" | "gilded" | "pine";

export const themeConfig = {
  defaultPreset: "deck" as ThemePresetId,
  defaultMode: "light" as "light" | "dark",
  allowModeSwitch: true,
  allowPresetSwitch: true,
  geometry: { radius: "4px", deviceRadius: "14%", maxWidth: "1200px" },
  presets: {
    deck: {
      label: "Pitch Deck Teal",
      light: { bg: "#eeebe2", surface: "#e4e0d4", ink: "#0f2b37", muted: "#4d626b", line: "#cfcabb", brand: "#0f3a4a", onBrand: "#f4f1e8", accent: "#ffb000", onAccent: "#131313", link: "#0b5f7c" },
      dark: { bg: "#08171e", surface: "#0e222b", ink: "#f1eee5", muted: "#9db2ba", line: "#1d3a46", brand: "#103c4d", onBrand: "#f4f1e8", accent: "#ffb000", onAccent: "#131313", link: "#7fd0ee" },
    },
    skyline: {
      label: "Skyline Yellow",
      light: { bg: "#f6f6f4", surface: "#e9e9e6", ink: "#111214", muted: "#555a60", line: "#d5d5d0", brand: "#17181a", onBrand: "#ffffff", accent: "#f7dc3f", onAccent: "#111214", link: "#1d4ed8" },
      dark: { bg: "#0b0b0d", surface: "#151518", ink: "#f4f4f5", muted: "#a1a1aa", line: "#27272c", brand: "#1b1c20", onBrand: "#ffffff", accent: "#f7dc3f", onAccent: "#111214", link: "#93b4ff" },
    },
    gilded: {
      label: "Gilded Metropolis",
      light: { bg: "#fbf8f2", surface: "#f1eadc", ink: "#21160c", muted: "#6b5a46", line: "#e2d6bf", brand: "#211d18", onBrand: "#fdf7ea", accent: "#f2be5c", onAccent: "#21160c", link: "#8a5a0b" },
      dark: { bg: "#131110", surface: "#1d1a17", ink: "#f7f0e2", muted: "#b3a58e", line: "#342e26", brand: "#26211b", onBrand: "#fdf7ea", accent: "#f2be5c", onAccent: "#21160c", link: "#f2be5c" },
    },
    pine: {
      label: "Corporate Pine",
      light: { bg: "#f4f6f5", surface: "#e7ecea", ink: "#10211d", muted: "#4f625d", line: "#d3ddda", brand: "#155347", onBrand: "#f2fbf8", accent: "#dcf763", onAccent: "#10211d", link: "#1b6b5a" },
      dark: { bg: "#08110f", surface: "#101d1a", ink: "#eaf5f1", muted: "#93aba4", line: "#203530", brand: "#14483d", onBrand: "#f2fbf8", accent: "#dcf763", onAccent: "#10211d", link: "#7ee0c4" },
    },
  },
};
