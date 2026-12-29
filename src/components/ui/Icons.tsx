import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBehance, faDribbble, faFigma, faGithub, faInstagram, faLinkedinIn, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { portfolioConfig } from "../../../config/portfolio.config";

const brandIcons: Record<string, IconDefinition> = {
  dribbble: faDribbble,
  behance: faBehance,
  figma: faFigma,
  github: faGithub,
  linkedin: faLinkedinIn,
  x: faXTwitter,
  instagram: faInstagram,
};

export function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-1 ${className}`}>
      {Object.entries(portfolioConfig.socials)
        .filter(([, url]) => url)
        .map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer noopener" aria-label={name} className="flex h-10 w-10 items-center justify-center bg-current/10 transition-transform hover:-translate-y-0.5">
            <FontAwesomeIcon icon={brandIcons[name]} />
          </a>
        ))}
    </div>
  );
}

export function Emblem({ kind, className = "h-12 w-12" }: { kind: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {kind === "strategy" && (
        <>
          <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="24" cy="24" r="11" fill="currentColor" opacity=".25" />
          <path d="m24 24 16-16M32 8h8v8" stroke="var(--accent)" strokeWidth="4" fill="none" />
          <circle cx="24" cy="24" r="4" fill="var(--accent)" />
        </>
      )}
      {kind === "systems" && (
        <>
          <path d="M14 4h10v13H14a6.5 6.5 0 0 1 0-13Z" fill="var(--accent)" />
          <path d="M24 4h10a6.5 6.5 0 0 1 0 13H24Z" fill="currentColor" />
          <path d="M14 17h10v14H14a7 7 0 0 1 0-14Z" fill="currentColor" opacity=".55" />
          <circle cx="31" cy="24" r="7" fill="var(--accent)" opacity=".75" />
          <path d="M14 31h10v7a7 7 0 1 1-10-7Z" fill="currentColor" opacity=".3" />
        </>
      )}
      {kind === "brand" && (
        <>
          <path d="M6 38C10 8 34 40 42 10" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M6 38 12 14M42 10l-6 24" stroke="var(--accent)" strokeWidth="2" />
          <rect x="2" y="34" width="8" height="8" fill="currentColor" />
          <rect x="38" y="6" width="8" height="8" fill="currentColor" />
          <circle cx="12" cy="14" r="4" fill="var(--accent)" />
          <circle cx="36" cy="34" r="4" fill="var(--accent)" />
        </>
      )}
      {kind === "proto" && (
        <>
          <rect x="6" y="6" width="22" height="30" fill="currentColor" opacity=".3" />
          <rect x="20" y="14" width="22" height="30" fill="currentColor" />
          <path d="m27 22 10 7-10 7z" fill="var(--accent)" />
        </>
      )}
    </svg>
  );
}

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" fill="var(--brand)" />
      <path d="M12 50 28 14h8l16 36h-9l-11-26-11 26z" fill="var(--on-brand)" />
      <path d="M36 44h28v8H36zM0 44h8v8H0z" fill="var(--accent)" />
    </svg>
  );
}
