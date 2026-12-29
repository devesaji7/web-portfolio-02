import { readdir, readFile, writeFile } from "node:fs/promises";
import { portfolioConfig } from "../config/portfolio.config";
import { seoConfig } from "../config/seo.config";
import { parseFrontmatter } from "../src/lib/frontmatter";

const base = seoConfig.siteUrl.replace(/\/$/, "");
const escape = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function collection(folder: string) {
  const names = (await readdir(folder)).filter((n) => n.endsWith(".md"));
  return Promise.all(
    names.map(async (name) => {
      const { data } = parseFrontmatter(await readFile(`${folder}/${name}`, "utf8"));
      return { slug: name.replace(/\.md$/, ""), ...(data as Record<string, string>) } as Record<string, string>;
    }),
  );
}

async function main() {
  const work = await collection("content/work");
  const journal = portfolioConfig.sections.enableJournal ? (await collection("content/journal")).sort((a, b) => b.date.localeCompare(a.date)) : [];
  const { identity } = portfolioConfig;

  await writeFile("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`);
  await writeFile("public/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
  const items = journal
    .map((e) => `<item><title>${escape(e.title)}</title><link>${base}/#/journal/${e.slug}</link><guid>${base}/#/journal/${e.slug}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate><description>${escape(e.thesis ?? "")}</description></item>`)
    .join("");
  await writeFile("public/rss.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${escape(identity.name)} Journal</title><link>${base}/</link><description>${escape(seoConfig.description)}</description>${items}</channel></rss>\n`);
  const llms = [
    `# ${identity.name}`,
    `> ${identity.discipline}. ${identity.city}. ${identity.availability.label}.`,
    "",
    "## Specialties",
    ...seoConfig.llms.specialties.map((s) => `- ${s}`),
    "",
    "## Case studies",
    ...work.map((w) => `- [${w.title}](${base}/#/work/${w.slug}): ${w.summary} Outcome: ${w.impactMetric}`),
    "",
    "## Visual systems",
    ...portfolioConfig.brandArchive.map((b) => `- ${b.title} (${b.kind}, ${b.year})`),
    "",
    "## Contact",
    `- Email: ${identity.email}`,
    ...Object.entries(portfolioConfig.socials).filter(([, v]) => v).map(([k, v]) => `- ${k}: ${v}`),
    "",
  ].join("\n");
  await writeFile("public/llms.txt", llms);
  console.log("SEO files written to public/");
}

main();
