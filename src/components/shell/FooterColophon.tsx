import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp, faCode, faTerminal, faRobot, faRss, faSitemap } from "@fortawesome/free-solid-svg-icons";
import { portfolioConfig } from "../../../config/portfolio.config";
import { useCopy } from "@/lib/hooks";
import { navItems, useSite } from "@/lib/site";
import { media } from "@/lib/media";
import { Socials } from "../ui/Icons";

export function FooterColophon() {
  const site = useSite();
  const { copied, copy } = useCopy();
  const { identity } = portfolioConfig;
  return (
    <footer className="no-print mt-[var(--section)] bg-brand text-on-brand">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[auto_1fr_1.3fr] md:items-center">
        <div className="hidden gap-3 md:flex">
          {["phonewoman", "avatar"].map((id) => (
            <div key={id} className="duotone h-48 w-28">
              <img src={media(id)} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </div>
          ))}
        </div>
        <div className="min-w-0 text-sm">
          <p className="kicker mb-3">Contact us</p>
          <dl>
            <dt className="border-b border-white/30 pb-1 font-bold">Email</dt>
            <dd className="py-2"><button className="break-all underline" onClick={() => copy(identity.email)}>{copied ? "Copied" : identity.email}</button></dd>
            <dt className="border-b border-white/30 pb-1 font-bold">Studio</dt>
            <dd className="py-2">{identity.city}</dd>
            <dt className="border-b border-white/30 pb-1 font-bold">Pages</dt>
            <dd className="flex flex-wrap gap-x-3 py-2">{navItems().map((n) => <a key={n.to} href={`#${n.to}`}>{n.label}</a>)}</dd>
          </dl>
        </div>
        <div className="relative min-w-0">
          <p className="display text-[clamp(3rem,9vw,6rem)]">Thank you!</p>
          <p className="kicker mt-1">{identity.availability.label}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#/contact" className="btn btn-accent">Start a project</a>
            <Socials />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2" aria-hidden="true">
        <i className="h-3 w-6 bg-accent" />
        <i className="h-3 w-16 bg-accent" />
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4 text-xs">
        <p className="opacity-70">© {new Date().getFullYear()} {identity.name}</p>
        <div className="flex items-center">
          <a className="util" href="./rss.xml" aria-label="RSS feed" title="RSS"><FontAwesomeIcon icon={faRss} /></a>
          <a className="util" href="./llms.txt" aria-label="llms.txt" title="llms.txt"><FontAwesomeIcon icon={faRobot} /></a>
          <a className="util" href="./sitemap.xml" aria-label="Sitemap" title="Sitemap"><FontAwesomeIcon icon={faSitemap} /></a>
          <button className="util" onClick={site.openPalette} aria-label="Command palette" title="⌘K Command Palette"><FontAwesomeIcon icon={faTerminal} /></button>
          <button className="util" onClick={site.openCredits} aria-label="Template Architecture & Credits" title="Template Architecture & Credits"><FontAwesomeIcon icon={faCode} /></button>
          <button className="util" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" title="Back to top"><FontAwesomeIcon icon={faArrowUp} /></button>
        </div>
      </div>
    </footer>
  );
}
