export interface ShippedSite {
  url: string;
  customTitle?: string;
  customSummary?: string;
  client?: string;
  year?: string;
  role?: string;
  impactMetric?: string;
  palette?: string[];
  typographyPairing?: [string, string];
  featured?: boolean;
}

export const portfolioConfig = {
  identity: {
    name: "Elliot Marsh",
    discipline: "Product & Brand Designer",
    headline: "I design products people finish using.",
    statement: "Eight years turning tangled flows into calm interfaces, and giving young companies an identity that holds up on a phone screen and a shop shelf.",
    city: "Lisbon, Portugal",
    timezone: "Europe/Lisbon",
    availability: { open: true, label: "Booking projects for next quarter" },
    email: "hello@example.com",
    whatsapp: "",
    bookingUrl: "",
    portrait: "avatar",
    cvMode: "print" as "print" | "hidden",
  },
  socials: {
    dribbble: "https://dribbble.com",
    behance: "https://behance.net",
    figma: "https://figma.com/@figma",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    x: "",
    instagram: "https://instagram.com",
  },
  sections: {
    enableJournal: true,
    enableBrandArchive: true,
    enablePlayground: true,
    enableProcess: true,
    enableResumePrint: true,
  },
  clients: ["Courtside", "Wayfare", "Ledgerline", "Harvest Supply", "North Bean"],
  experience: [
    { year: "2023", period: "2023 — Now", role: "Independent Product Designer", studio: "Marsh Studio", scope: "Product and identity work for seed to Series B teams in sport, travel and finance." },
    { year: "2021", period: "2021 — 2023", role: "Senior Product Designer", studio: "Ledgerline", scope: "Led the web redesign and built the first shared design system across four apps." },
    { year: "2019", period: "2019 — 2021", role: "Product Designer", studio: "Wayfare", scope: "Owned search, booking and host messaging on iOS and Android." },
    { year: "2017", period: "2017 — 2019", role: "Visual Designer", studio: "Field Office", scope: "Identity, packaging and exhibition graphics for hospitality clients." },
  ],
  pillars: [
    { title: "Decide, then decorate", body: "Every screen gets one primary job before it gets a colour." },
    { title: "Show the trade-off", body: "Options are presented with what they cost, not only what they give." },
    { title: "Systems over screens", body: "Tokens and components so the tenth feature is as sharp as the first." },
  ],
  capabilities: [
    { id: "strategy", title: "Product & UX Strategy", items: ["Discovery interviews", "Journey mapping", "Information architecture", "Usability testing", "Metrics framing"] },
    { id: "systems", title: "Interface & Design Systems", items: ["Figma libraries", "Variables and tokens", "Responsive grids", "Component specs", "Accessibility AA"] },
    { id: "brand", title: "Brand & Typography", items: ["Naming support", "Logo systems", "Type pairing", "Packaging", "Art direction"] },
    { id: "proto", title: "Prototyping & Handoff", items: ["Figma prototypes", "Motion specs", "HTML and CSS", "Framer", "Design QA"] },
  ],
  uses: [
    { group: "Hardware", items: [["MacBook Pro 14", "Daily driver"], ["27 inch 5K display", "Calibrated monthly to D65, 120 nits"], ["iPhone and Pixel", "Real device testing"], ["Wacom Intuos", "Mark drawing"]] },
    { group: "Software", items: [["Figma", "Interface and systems"], ["Illustrator", "Identity and packaging"], ["Framer", "Live prototypes"], ["Notion", "Research repository"]] },
    { group: "Plugins & Type", items: [["Contrast", "WCAG checks"], ["Tokens Studio", "Token sync"], ["Plus Jakarta Sans", "Interface type"], ["League Spartan", "Display type"]] },
  ],
  shippedSites: [] as ShippedSite[],
  brandArchive: [
    { id: "north-bean", title: "North Bean packaging", kind: "Packaging", year: "2025", image: "packaging", swatches: [["Harbour Teal", "#0F3A4A", "PMS 3035 C"], ["Roast Amber", "#FFB000", "PMS 1375 C"], ["Paper Bone", "#EEEBE2", "PMS 9043 C"]] },
    { id: "form-week", title: "Form Week posters", kind: "Poster", year: "2024", image: "poster", swatches: [["Signal Yellow", "#F7DC3F", "PMS 114 C"], ["Press Black", "#111214", "PMS Black 6 C"]] },
    { id: "field-office", title: "Field Office campaign", kind: "Identity", year: "2023", image: "towers", swatches: [["Graphite", "#3A3F46", "PMS 432 C"], ["Signal Yellow", "#F7DC3F", "PMS 114 C"]] },
    { id: "gilded-report", title: "Skyward annual report", kind: "Editorial", year: "2023", image: "city", swatches: [["Gilded", "#F2BE5C", "PMS 142 C"], ["Espresso", "#21160C", "PMS Black 4 C"]] },
    { id: "atelier-mark", title: "Studio monogram", kind: "Logo", year: "2022", image: "monogram", swatches: [["Harbour Teal", "#0F3A4A", "PMS 3035 C"], ["Roast Amber", "#FFB000", "PMS 1375 C"]] },
    { id: "design-team", title: "Field Office portraits", kind: "Art direction", year: "2022", image: "studio", swatches: [["Ink", "#141413", "PMS Black C"]] },
  ],
  testimonials: [
    { quote: "Elliot cut our checkout to three steps and could explain why each removed field was safe to lose.", name: "Priya Raman", title: "Head of Product, Harvest Supply" },
    { quote: "The system he left behind is why our small team still ships consistent screens.", name: "Jonas Keller", title: "CTO, Ledgerline" },
  ],
  inquiry: { provider: "mailto" as "mailto" | "web3forms" | "formspree", web3formsKey: "", formspreeId: "" },
};
