import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { portfolioConfig } from "../../../config/portfolio.config";
import { useClock, useCopy } from "@/lib/hooks";
import { media } from "@/lib/media";
import { PhoneStage } from "../three/PhoneStage";
import { Socials } from "../ui/Icons";

export function Hero() {
  const { identity, clients } = portfolioConfig;
  const time = useClock(identity.timezone);
  const { copied, copy } = useCopy();
  const [first, ...rest] = identity.name.split(" ");
  return (
    <section className="relative overflow-hidden bg-brand text-on-brand">
      <div className="hero-grid">
        <div className="hero-strip">
          <div className="duotone hero-strip-a"><img src={media("studio")} alt="Designers reviewing interface sketches" className="h-full w-full object-cover" /></div>
          <div className="hero-strip-b relative overflow-hidden bg-[#dfaa45]">
            <img src={media(identity.portrait)} alt={identity.name} width={400} height={400} className="h-full w-full object-cover object-top" />
          </div>
          <div className="hero-blocks" aria-hidden="true"><i className="h-4 w-5 bg-accent" /><i className="h-4 w-12 bg-accent" /></div>
        </div>

        <div className="hero-copy min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className={`live-dot ${identity.availability.open ? "bg-[#4ade80]" : "bg-[#f87171]"}`} />
            {identity.availability.label}
          </p>
          <h1 className="display mt-5 text-[clamp(3.4rem,8.4vw,7rem)] leading-[0.88]">
            <span className="block">{first}</span>
            <span className="flex items-center gap-4">
              <span>{rest.join(" ")}</span>
              <span className="flex min-w-8 flex-1 gap-2" aria-hidden="true"><i className="h-[0.34em] w-[0.14em] bg-accent" /><i className="bar-grow h-[0.34em] flex-1 bg-accent" /></span>
            </span>
          </h1>
          <p className="mt-3 text-xs font-medium tracking-[0.28em] uppercase">{identity.discipline}</p>
          <p className="mt-6 max-w-md text-lg font-bold text-balance">{identity.headline}</p>
          <p className="mt-2 max-w-md text-sm opacity-80">{identity.statement}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="btn btn-accent" onClick={() => copy(identity.email)}><FontAwesomeIcon icon={faCopy} /> {copied ? "Copied" : "Copy Email"}</button>
            <a className="btn bg-white/10" href={identity.bookingUrl || "#/contact"}><FontAwesomeIcon icon={faCalendarCheck} /> Book Discovery Call</a>
          </div>
          <Socials className="mt-3" />
        </div>

        <div className="hero-stage">
          <PhoneStage />
        </div>
      </div>
      <dl className="wrap grid gap-5 pt-2 pb-8 text-sm sm:grid-cols-3">
        <div>
          <dt className="border-b border-white/40 pb-2 font-bold">Studio clock</dt>
          <dd className="pt-2 opacity-85">{identity.city} <span className="font-mono tabular-nums">{time}</span></dd>
        </div>
        <div>
          <dt className="border-b border-white/40 pb-2 font-bold">Selected clients</dt>
          <dd className="flex flex-wrap gap-x-3 pt-2 opacity-85">{clients.map((c) => <span key={c}>{c}</span>)}</dd>
        </div>
        <div>
          <dt className="border-b border-white/40 pb-2 font-bold">Focus</dt>
          <dd className="pt-2 opacity-85">Product UX, design systems, brand identity</dd>
        </div>
      </dl>
    </section>
  );
}
