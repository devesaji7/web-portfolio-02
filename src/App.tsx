import type { ReactNode } from "react";
import { portfolioConfig } from "../config/portfolio.config";
import { RootLayout } from "./app/layout";
import HomePage from "./app/page";
import AboutPage from "./app/about/page";
import BrandArchivePage from "./app/brand-archive/page";
import ContactPage from "./app/contact/page";
import JournalPage from "./app/journal/page";
import EssayPage from "./app/journal/[slug]/page";
import PlaygroundPage from "./app/playground/page";
import ProcessPage from "./app/process/page";
import ResumePage from "./app/resume/page";
import UsesPage from "./app/uses/page";
import WorkPage from "./app/work/page";
import CaseStudyPage from "./app/work/[slug]/page";
import { essays, projects } from "./lib/content";
import { useRoute } from "./lib/hooks";

function resolve(path: string): { title: string; node: ReactNode } {
  const { sections, identity, experience } = portfolioConfig;
  const [root = "", slug] = path.split("/").filter(Boolean);
  if (!root) return { title: "", node: <HomePage /> };
  if (root === "work") {
    const project = projects.find((p) => p.slug === slug);
    return project ? { title: project.title, node: <CaseStudyPage key={project.slug} project={project} /> } : { title: "Work", node: <WorkPage /> };
  }
  if (root === "journal" && sections.enableJournal) {
    const essay = essays.find((e) => e.slug === slug);
    return essay ? { title: essay.title, node: <EssayPage key={essay.slug} essay={essay} /> } : { title: "Journal", node: <JournalPage /> };
  }
  const table: Record<string, { title: string; node: ReactNode; enabled: boolean }> = {
    "brand-archive": { title: "Brand Archive", node: <BrandArchivePage />, enabled: sections.enableBrandArchive },
    playground: { title: "Playground", node: <PlaygroundPage />, enabled: sections.enablePlayground },
    process: { title: "Process", node: <ProcessPage />, enabled: sections.enableProcess },
    about: { title: "About", node: <AboutPage />, enabled: true },
    uses: { title: "Uses", node: <UsesPage />, enabled: true },
    resume: { title: "Resume", node: <ResumePage />, enabled: identity.cvMode !== "hidden" && experience.length > 0 },
    contact: { title: "Contact", node: <ContactPage />, enabled: true },
  };
  const match = table[root];
  return match?.enabled ? match : { title: "", node: <HomePage /> };
}

export default function App() {
  const path = useRoute();
  const { title, node } = resolve(path);
  return (
    <RootLayout path={path} title={title}>
      {node}
    </RootLayout>
  );
}
