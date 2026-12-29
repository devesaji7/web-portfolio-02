import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import generated from "../../generated/projects.json";
import { portfolioConfig } from "../../config/portfolio.config";
import { media } from "./media";
import { parseFrontmatter } from "./frontmatter";

export interface Hotspot {
  x: number;
  y: number;
  label: string;
  rationale: string;
  impact: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  role: string;
  category: string[];
  summary: string;
  impactMetric: string;
  featured: boolean;
  order: number;
  desktop: string;
  mobile: string;
  beforeImage: string;
  afterImage: string;
  plate: string;
  palette: string[];
  typographyPairing: [string, string];
  spacing: number[];
  hotspots: Hotspot[];
  liveUrl: string;
  html: string;
}

export interface Essay {
  slug: string;
  title: string;
  thesis: string;
  date: string;
  topic: string;
  featured: boolean;
  cover: string;
  minutes: number;
  html: string;
  headings: { id: string; text: string }[];
}

const workFiles = import.meta.glob("../../content/work/*.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const journalFiles = import.meta.glob("../../content/journal/*.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeStringify);

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function render(body: string) {
  const headings: { id: string; text: string }[] = [];
  const html = String(processor.processSync(body))
    .replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "");
      const id = slugify(text);
      headings.push({ id, text });
      return `<h2 id="${id}">${inner}</h2>`;
    })
    .replace(/src="media:([\w-]+)"/g, (_, key: string) => `loading="lazy" src="${media(key)}"`)
    .replace(/<blockquote>\s*<p>\[!(NOTE|TIP|WARNING)\]/g, (_, kind: string) => `<blockquote class="callout"><p><strong>${kind}</strong> `)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { html, headings };
}

function fileSlug(path: string) {
  return path.split("/").pop()!.replace(/\.md$/, "");
}

const markdownProjects: Project[] = Object.entries(workFiles).map(([path, raw]) => {
  const { data, body } = parseFrontmatter(raw);
  return {
    slug: fileSlug(path),
    title: "",
    client: "",
    year: "",
    role: "",
    category: [],
    summary: "",
    impactMetric: "",
    featured: false,
    order: 99,
    desktop: "",
    mobile: "",
    beforeImage: "",
    afterImage: "",
    plate: "deck",
    palette: [],
    typographyPairing: ["League Spartan", "Plus Jakarta Sans"],
    spacing: [4, 8, 16, 24, 40],
    hotspots: [],
    liveUrl: "",
    ...(data as Partial<Project>),
    html: render(body).html,
  } as Project;
});

const shipped: Project[] = (generated as { url: string; title: string; description: string; image: string }[]).map((entry, index) => {
  const override = portfolioConfig.shippedSites.find((site) => site.url === entry.url);
  const title = override?.customTitle || entry.title;
  return {
    slug: slugify(title) || `site-${index}`,
    title,
    client: override?.client ?? new URL(entry.url).hostname,
    year: override?.year ?? "",
    role: override?.role ?? "Design",
    category: ["Product UX"],
    summary: override?.customSummary || entry.description,
    impactMetric: override?.impactMetric ?? "",
    featured: override?.featured ?? false,
    order: 50 + index,
    desktop: entry.image || "travel",
    mobile: "",
    beforeImage: "",
    afterImage: "",
    plate: "skyline",
    palette: override?.palette ?? [],
    typographyPairing: override?.typographyPairing ?? ["Plus Jakarta Sans", "Plus Jakarta Sans"],
    spacing: [4, 8, 16, 24],
    hotspots: [],
    liveUrl: entry.url,
    html: "",
  };
});

export const projects: Project[] = [...markdownProjects, ...shipped].sort((a, b) => a.order - b.order);

export const essays: Essay[] = Object.entries(journalFiles)
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const { html, headings } = render(body);
    return {
      slug: fileSlug(path),
      title: fileSlug(path),
      thesis: "",
      date: "2025-01-01",
      topic: "Notes",
      featured: false,
      cover: "",
      ...(data as Partial<Essay>),
      minutes: Math.max(1, Math.round(body.split(/\s+/).length / 210)),
      html,
      headings,
    } as Essay;
  })
  .sort((a, b) => b.date.localeCompare(a.date));
