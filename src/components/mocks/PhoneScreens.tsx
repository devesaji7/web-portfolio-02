import { Chip, Photo, StatusBar, Surface } from "./kit";

export function SportFeed() {
  return (
    <Surface kind="phone" className="bg-[#f4f6f9] text-[#111]">
      <StatusBar />
      <div className="flex items-center justify-between px-[1.2em] py-[0.4em]">
        <b className="text-[1.35em] italic"><span className="mr-[0.25em] bg-[#f0452b] px-[0.3em] text-white not-italic">C</span>Courtside</b>
        <Chip bg="#e3f3ff" fg="#0e6fb0">12,450 pts</Chip>
      </div>
      <div className="flex gap-[0.7em] overflow-hidden px-[1.2em] py-[0.8em]">
        {["avatar", "phonewoman", "studio", "athlete", "city"].map((id, i) => (
          <div key={id} className="shrink-0 text-center">
            <div className="h-[3.4em] w-[3.4em] overflow-hidden rounded-full border-[0.18em] border-[#0e8fd8] bg-[#cde8fa]"><Photo id={id} className="h-full w-full" position="top" /></div>
            <div className="mt-[0.3em] text-[0.65em]">{["You", "Mia", "Leo", "Kai", "Audrey"][i]}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-[0.5em] px-[1.2em]">
        <Chip bg="#111" fg="#fff">For You</Chip>
        <Chip bg="#fff" fg="#333">Following</Chip>
        <Chip bg="#fff" fg="#333">Sports</Chip>
      </div>
      <div className="mt-[0.9em] flex min-h-0 flex-1 flex-col bg-white p-[1.2em]">
        <div className="flex items-center justify-between">
          <b className="text-[0.95em]">Daniel Taylor</b>
          <Chip bg="#eef1f4" fg="#111">Follow</Chip>
        </div>
        <p className="my-[0.7em] text-[0.85em] text-[#556]">Doubles tonight, one spot open on court four.</p>
        <div className="min-h-0 flex-1 overflow-hidden rounded-[1em] bg-[#0e8fd8]"><Photo id="athlete" className="h-full w-full" position="top" /></div>
      </div>
      <div className="flex justify-around bg-white py-[1em] text-[0.72em] font-bold text-[#8a95a0]"><span className="text-[#0e8fd8]">Home</span><span>Courts</span><span>Matches</span><span>Profile</span></div>
    </Surface>
  );
}

export function SportLive() {
  return (
    <Surface kind="phone" className="bg-[#f4f6f9] text-[#111]">
      <StatusBar />
      <div className="flex gap-[0.5em] px-[1.2em] py-[0.6em]"><Chip bg="#111" fg="#fff">Live</Chip><Chip bg="#fff" fg="#333">Community</Chip><Chip bg="#fff" fg="#333">Highlights</Chip></div>
      <div className="relative mx-[1.2em] h-[13em] shrink-0 overflow-hidden rounded-[1.2em] bg-[#3a0d12]">
        <Photo id="city" className="h-full w-full opacity-40" />
        <b className="absolute inset-0 flex items-center justify-center text-[3.4em] italic text-white">VS</b>
        <span className="absolute top-[0.8em] left-[0.8em]"><Chip bg="#e8262e" fg="#fff">LIVE 12:04</Chip></span>
      </div>
      <div className="px-[1.2em] py-[0.9em]">
        <b>Regular Season: North vs Harbour</b>
        <div className="mt-[0.3em] text-[0.75em] text-[#789]">Centre Court · 17.2k watching</div>
        <div className="mt-[0.9em] rounded-full bg-[#e8262e] py-[0.8em] text-center text-[0.9em] font-bold text-white">Watch live</div>
      </div>
      <div className="flex justify-between px-[1.2em] text-[0.9em]"><b>Live now</b><span className="text-[#789]">See all</span></div>
      {["Tennis Open quarter finals", "Padel city league", "Sunday doubles ladder"].map((t, i) => (
        <div key={t} className="mx-[1.2em] mt-[0.8em] flex items-center gap-[0.9em] rounded-[1em] bg-white p-[0.7em]">
          <div className="h-[4em] w-[4em] shrink-0 overflow-hidden rounded-[0.7em] bg-[#0e8fd8]"><Photo id={["athlete", "travel", "studio"][i]} className="h-full w-full" position="top" /></div>
          <div className="min-w-0"><b className="block truncate text-[0.85em]">{t}</b><span className="text-[0.72em] text-[#789]">Court {i + 2}</span></div>
        </div>
      ))}
    </Surface>
  );
}

export function TravelHome() {
  return (
    <Surface kind="phone" className="bg-[#f4f4f1] text-[#151515]">
      <StatusBar />
      <div className="px-[1.2em]">
        <div className="text-[0.75em] text-[#777]">Good morning, Daniel</div>
        <div className="mt-[0.3em] text-[2em] font-extrabold leading-[1.08]">Find the<br /><span className="bg-[#d8fa5a] px-[0.15em]">perfect</span> place</div>
        <div className="mt-[0.8em] rounded-full bg-white px-[1.2em] py-[0.85em] text-[0.8em] text-[#888]">Start your search</div>
        <div className="mt-[0.7em] flex gap-[0.4em]"><Chip bg="#151515" fg="#fff">Hotels</Chip><Chip bg="#fff" fg="#222">Flights</Chip><Chip bg="#fff" fg="#222">Cars</Chip></div>
      </div>
      <div className="relative mx-[1.2em] mt-[0.9em] min-h-0 flex-1 overflow-hidden rounded-[1.4em]">
        <Photo id="travel" className="h-full w-full" />
        <span className="absolute top-[0.8em] left-[0.8em]"><Chip bg="#fff" fg="#111">4.9 rating</Chip></span>
        <div className="absolute inset-x-[0.7em] bottom-[0.7em] flex items-center justify-between rounded-[1em] bg-white p-[0.9em]"><div><b className="text-[0.9em]">Lagoon Lodge</b><div className="text-[0.7em] text-[#888]">Indonesia</div></div><b>$220</b></div>
      </div>
      <div className="m-[1em] flex justify-between rounded-full bg-[#151515] p-[0.5em] text-[0.72em] font-bold text-white"><span className="rounded-full bg-[#d8fa5a] px-[1.2em] py-[0.7em] text-[#111]">Home</span><span className="self-center">Trips</span><span className="self-center">Saved</span><span className="self-center pr-[1em]">You</span></div>
    </Surface>
  );
}

export function TravelBooking() {
  return (
    <Surface kind="phone" className="bg-[#f4f4f1] text-[#151515]">
      <div className="relative h-[16em] shrink-0"><Photo id="room" className="h-full w-full" /><div className="absolute inset-x-0 top-0"><StatusBar light /></div></div>
      <div className="relative -mt-[2em] mx-[1em] flex items-center justify-between rounded-[1.1em] bg-[#e1f2f7] p-[1em]"><div><b>Casa Alba</b><div className="text-[0.72em] text-[#678]">Old town, Porto</div></div><Chip bg="#fff" fg="#111">4.8</Chip></div>
      <div className="m-[1em] rounded-[1.1em] bg-white p-[1em]">
        <b className="text-[0.9em]">Your trip</b>
        {[["Check in", "20 May"], ["Check out", "24 May"], ["Guests", "2 adults"]].map(([a, b]) => (
          <div key={a} className="mt-[0.6em] flex justify-between rounded-[0.7em] bg-[#f4f4f1] px-[0.9em] py-[0.8em] text-[0.78em]"><span>{a}</span><b>{b}</b></div>
        ))}
      </div>
      <div className="mx-[1em] flex-1 text-[0.8em]">
        {[["Room, 4 nights", "$360"], ["Service", "$20"], ["Total", "$380"]].map(([a, b]) => (
          <div key={a} className="flex justify-between border-b border-[#ddd] py-[0.6em]"><span>{a}</span><b>{b}</b></div>
        ))}
      </div>
      <div className="m-[1em] rounded-full bg-[#d8fa5a] py-[1em] text-center font-bold">Confirm booking</div>
    </Surface>
  );
}

export function StayChat() {
  return (
    <Surface kind="phone" className="bg-white text-[#151515]">
      <StatusBar />
      <div className="px-[1.2em] py-[0.6em]"><b className="text-[1.7em]">Messages</b><div className="mt-[0.6em] rounded-full bg-[#f1f1ee] px-[1.2em] py-[0.8em] text-[0.8em] text-[#888]">Search inbox</div>
        <div className="mt-[0.7em] flex gap-[0.4em]"><Chip bg="#151515" fg="#fff">All</Chip><Chip bg="#f1f1ee" fg="#222">Travelling</Chip><Chip bg="#f1f1ee" fg="#222">Support</Chip></div>
      </div>
      {[["phonewoman", "Sara K.", "Early check-in works for us"], ["avatar", "John D.", "Sent the door code"], ["studio", "Ahmed B.", "Towels are in the hall"], ["athlete", "Malika", "Can you bring a racket?"], ["city", "Casa Alba", "Your receipt is ready"]].map(([img, name, text]) => (
        <div key={name} className="flex items-center gap-[0.9em] border-b border-[#eee] px-[1.2em] py-[1em]">
          <div className="h-[3.2em] w-[3.2em] shrink-0 overflow-hidden rounded-full bg-[#dde]"><Photo id={img} className="h-full w-full" position="top" /></div>
          <div className="min-w-0"><b className="text-[0.9em]">{name}</b><div className="truncate text-[0.76em] text-[#888]">{text}</div></div>
        </div>
      ))}
    </Surface>
  );
}

export function RecipeMap() {
  return (
    <Surface kind="phone" className="bg-[#e7ecdf] text-[#151515]">
      <StatusBar />
      <div className="relative min-h-0 flex-1">
        <svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <path d="M-5 30 40 44 70 20 110 36M10-5 32 60 20 135M-5 96 55 78 110 100M68-5 58 70 80 135" stroke="#fff" strokeWidth="4" fill="none" />
          <path d="M62 82q18-6 34 6v24q-20 8-34-6z" fill="#c4dfa8" />
          <path d="M-5 112q30-18 58 4t57-2v30H-5z" fill="#b9dcee" />
          {[[24, 40], [60, 28], [46, 66], [76, 60], [34, 92]].map(([x, y]) => (<g key={x}><circle cx={x} cy={y} r="6" fill="#fff" /><circle cx={x} cy={y} r="3" fill="#f1622e" /></g>))}
        </svg>
        <span className="absolute top-[1em] left-[1em]"><Chip bg="#ffe7bf" fg="#111">Rome, Italy</Chip></span>
        <span className="absolute top-[35%] right-[0.8em]"><Chip bg="#3b82f6" fg="#fff">8 places</Chip></span>
      </div>
      <div className="bg-white p-[1.2em]">
        <b>Saved from your video</b>
        <div className="mt-[0.8em] flex items-center gap-[0.8em]"><div className="h-[3.6em] w-[3.6em] shrink-0 overflow-hidden rounded-[0.7em]"><Photo id="travel" className="h-full w-full" /></div><div><b className="text-[0.85em]">Trevi Fountain</b><div className="text-[0.72em] text-[#888]">Piazza di Trevi</div></div></div>
        <div className="mt-[1em] rounded-full bg-[#151515] py-[0.9em] text-center text-[0.9em] font-bold text-white">Save to map</div>
      </div>
    </Surface>
  );
}

export function FintechMobile() {
  return (
    <Surface kind="phone" className="bg-[#111214] text-white">
      <StatusBar light />
      <div className="px-[1.2em] py-[0.8em]"><div className="text-[0.75em] text-[#999]">Available today</div><b className="text-[2.4em] tabular-nums">€482,190</b><div className="mt-[0.4em]"><Chip bg="#f7dc3f" fg="#111">+4.2% this week</Chip></div></div>
      <div className="flex h-[10em] items-end gap-[0.5em] px-[1.2em]">
        {[40, 55, 48, 70, 62, 85, 76, 96].map((h, i) => (<div key={i} className="flex-1" style={{ height: `${h}%`, background: i > 5 ? "#f7dc3f" : "#3a4450" }} />))}
      </div>
      <div className="mt-[1.2em] flex-1 rounded-t-[1.6em] bg-[#f6f6f4] p-[1.2em] text-[#111]">
        <b>Needs a decision</b>
        {[["Payroll run", "€96,400"], ["Vendor: Atlas", "€12,080"], ["VAT filing", "€31,552"], ["Card limit", "€5,000"]].map(([a, b]) => (
          <div key={a} className="flex justify-between border-b border-[#ddd] py-[0.9em] text-[0.82em]"><span>{a}</span><b className="tabular-nums">{b}</b></div>
        ))}
        <div className="mt-[1.2em] rounded-full bg-[#111214] py-[0.9em] text-center text-[0.85em] font-bold text-white">Review all</div>
      </div>
    </Surface>
  );
}

export function CommerceMobile() {
  return (
    <Surface kind="phone" className="bg-[#fbf8f2] text-[#21160c]">
      <StatusBar />
      <div className="px-[1.2em] py-[0.6em]"><div className="text-[0.75em] text-[#8a7a66]">Step 2 of 3</div><b className="text-[1.8em]">Review basket</b>
        <div className="mt-[0.6em] flex gap-[0.3em]">{[1, 1, 0].map((v, i) => <i key={i} className="h-[0.35em] flex-1" style={{ background: v ? "#f2be5c" : "#e2d6bf" }} />)}</div>
      </div>
      <div className="mx-[1.2em] flex justify-between bg-[#21160c] p-[0.9em] text-[0.8em] text-[#fbf8f2]"><span>Thu, 07:00 to 09:00</span><b className="text-[#f2be5c]">Change</b></div>
      <div className="flex-1 px-[1.2em]">
        {[["room", "Linen napkins x40", "€64.00"], ["packaging", "Roast coffee 6kg", "€118.00"], ["travel", "Citrus crate", "€32.50"], ["poster", "Menu boards x3", "€41.00"]].map(([img, a, b]) => (
          <div key={a} className="flex items-center gap-[0.8em] border-b border-[#e2d6bf] py-[0.8em]"><div className="h-[3.4em] w-[3.4em] shrink-0 overflow-hidden"><Photo id={img} className="h-full w-full" /></div><span className="flex-1 text-[0.82em]">{a}</span><b className="text-[0.85em] tabular-nums">{b}</b></div>
        ))}
      </div>
      <div className="bg-white p-[1.2em]"><div className="flex justify-between"><span>Total incl. delivery</span><b className="tabular-nums">€267.40</b></div><div className="mt-[0.8em] bg-[#f2be5c] py-[1em] text-center font-extrabold">Pay €267.40</div></div>
    </Surface>
  );
}
