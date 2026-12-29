import { media } from "@/lib/media";
import { Plate } from "../mocks/Plate";
import { PhoneFrame } from "../ui/Frames";
import { Reveal, SectionHead } from "../ui/Section";

function Laurel() {
  return (
    <svg viewBox="0 0 120 70" className="mx-auto mt-[4cqw] w-[62cqw]" aria-hidden="true">
      {[1, -1].map((side) => (
        <g key={side} transform={`translate(60 0) scale(${side} 1)`} fill="#fff">
          {Array.from({ length: 7 }, (_, i) => (
            <ellipse key={i} cx={36 + Math.sin((i / 6) * 2.6) * 12} cy={62 - i * 8.5} rx="6" ry="2.4" transform={`rotate(${-20 - i * 14} ${36 + Math.sin((i / 6) * 2.6) * 12} ${62 - i * 8.5})`} />
          ))}
        </g>
      ))}
      <text x="60" y="34" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">PLAYER</text>
      <text x="60" y="47" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">FIRST</text>
    </svg>
  );
}

export function StoreRail() {
  return (
    <section className="wrap pt-[var(--section)]" aria-label="App store showcase">
      <SectionHead index="01" light="Designed to be downloaded" title="Store-ready screens" aria-hidden aside="Product screens and the store stories that sell them, designed as one piece of work. Select a panel to read the case study." />
      <Reveal>
        <div className="rail">
          <a href="#/work/courtside" className="store bg-[linear-gradient(180deg,#0e8fd8,#8fd0f5_60%,#f3f8fb)] text-white">
            <p className="store-title text-center !text-[9cqw]">Courtside<span className="block font-medium !text-[6cqw]">Play more. Live more.</span></p>
            <Laurel />
            <div className="absolute top-[48%] left-[13%] w-[88%] rotate-[12deg]">
              <PhoneFrame><Plate source="screen:sport-feed" alt="Courtside feed" /></PhoneFrame>
            </div>
          </a>
          <a href="#/work/courtside" className="store store-sport bg-[linear-gradient(180deg,#0e8fd8,#a8dcf8_55%,#f3f8fb)] text-white">
            <p className="store-title text-center">Your ultimate<br />sports community</p>
            <img src={media("athlete")} alt="Tennis player leaping" loading="lazy" className="leap absolute top-[21%] left-[0%] z-10 w-[102%] drop-shadow-xl" />
            <div className="float-card absolute top-[52%] right-[6%] z-20 flex w-[64%] items-center gap-[3cqw] bg-white p-[3cqw] text-[#111]">
              <span className="bg-[#e8262e] px-[2cqw] py-[1cqw] text-[3.6cqw] font-bold text-white">Live</span>
              <span className="text-[4.2cqw] leading-tight font-bold">Quarter finals, Centre Court</span>
            </div>
            <div className="absolute top-[68%] left-[18%] w-[64%]">
              <PhoneFrame><Plate source="screen:sport-live" alt="Courtside live match" /></PhoneFrame>
            </div>
          </a>
          <a href="#/work/wayfare" className="store bg-[#ecebe6] text-[#141414]">
            <div className="absolute inset-x-0 bottom-0 h-[34%]"><img src={media("travel")} alt="Tropical lagoon" loading="lazy" className="h-full w-full object-cover [mask-image:linear-gradient(transparent,#000_45%)]" /></div>
            <p className="store-title relative">Find the<br /><mark className="hl-lime">perfect stay</mark><br />instantly</p>
            <p className="relative mx-[8cqw] mt-[3cqw] text-[4.4cqw] text-[#555]">Flights, rooms and hosts in one trip timeline.</p>
            <div className="absolute top-[43%] left-[14%] w-[72%] -rotate-[9deg]">
              <PhoneFrame><Plate source="screen:travel-home" alt="Wayfare home" /></PhoneFrame>
            </div>
          </a>
          <a href="#/work/wayfare" className="store bg-white text-[#141414]">
            <p className="store-title text-center">Easily <mark className="hl-lime">message</mark><br />your host</p>
            <div className="absolute top-[24%] right-[-24%] w-[78%] rotate-[10deg]">
              <PhoneFrame><Plate source="screen:stay-chat" alt="Wayfare messages" /></PhoneFrame>
            </div>
            <img src={media("phonewoman")} alt="Guest reading a message on her phone" loading="lazy" className="absolute bottom-0 left-[-12%] z-10 w-[98%]" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
