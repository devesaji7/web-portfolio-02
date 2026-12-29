import { Chip, Photo, Surface } from "./kit";

export function FintechDesktop() {
  return (
    <Surface kind="desktop" className="bg-[#f6f6f4] text-[#111214]">
      <div className="flex items-center gap-[2em] bg-[#111214] px-[2em] py-[1.1em] text-white"><b className="text-[1.3em]">Ledger<span className="text-[#f7dc3f]">line</span></b>{["Overview", "Payments", "Reports", "Team"].map((t, i) => <span key={t} className={i ? "text-[#999]" : "bg-[#f7dc3f] px-[0.6em] text-[#111]"}>{t}</span>)}</div>
      <div className="grid grid-cols-4 gap-[1em] p-[2em] pb-[1em]">
        {[["Available today", "€482,190"], ["Due this week", "€139,952"], ["Runway", "17.4 mo"], ["To approve", "6"]].map(([a, b], i) => (
          <div key={a} className="p-[1.2em]" style={{ background: i ? "#fff" : "#f7dc3f" }}><div className="text-[0.85em] opacity-70">{a}</div><b className="text-[2em] tabular-nums">{b}</b></div>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[2fr_1fr] gap-[1em] px-[2em] pb-[2em]">
        <div className="flex flex-col bg-white p-[1.4em]"><b>Cash in and out</b>
          <div className="mt-[1em] flex flex-1 items-end gap-[2.2em]">
            {[[50, 62], [68, 58], [72, 80], [60, 92], [80, 70], [88, 97]].map(([a, b], i) => (
              <div key={i} className="flex h-full flex-1 items-end gap-[0.25em]"><i className="flex-1 bg-[#3a4450]" style={{ height: `${a}%` }} /><i className="flex-1 bg-[#f7dc3f]" style={{ height: `${b}%` }} /></div>
            ))}
          </div>
        </div>
        <div className="bg-[#111214] p-[1.4em] text-white"><b>Needs a decision</b>
          {[["Payroll run", "€96,400"], ["Atlas invoice", "€12,080"], ["VAT filing", "€31,552"], ["Card limit", "€5,000"]].map(([a, b]) => (
            <div key={a} className="flex justify-between border-b border-[#333] py-[0.9em] text-[0.9em]"><span>{a}</span><b className="tabular-nums">{b}</b></div>
          ))}
          <div className="mt-[1.2em] bg-[#f7dc3f] py-[0.7em] text-center font-bold text-[#111]">Approve selected</div>
        </div>
      </div>
    </Surface>
  );
}

export function FintechLegacy() {
  return (
    <Surface kind="desktop" className="bg-[#c9ced6] font-serif text-[#333]">
      <div className="bg-[#44618f] px-[1em] py-[0.5em] text-white">LedgerLine Accounting v4.2 — File Edit View Tools Reports Window Help</div>
      <div className="flex flex-wrap gap-[0.3em] bg-[#e6e8ec] p-[0.5em] text-[0.8em]">{["New", "Open", "Save", "Print", "Export", "Import", "Sync", "Audit", "Refresh", "Settings", "Admin", "Logout"].map((t) => <span key={t} className="border border-[#999] bg-[#f4f4f4] px-[0.8em] py-[0.3em]">{t}</span>)}</div>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_3fr] gap-[0.5em] p-[0.5em]">
        <div className="bg-white p-[0.8em] text-[0.8em] text-[#22c]">{["Dashboard Home", "Accounts Receivable", "Accounts Payable", "General Ledger", "Journal Entries", "Bank Feeds", "Fixed Assets", "Tax Centre", "Payroll", "Budgets", "User Mgmt"].map((t) => <div key={t} className="py-[0.35em] underline">{t}</div>)}</div>
        <div className="grid grid-cols-3 gap-[0.5em]">
          {[0, 1, 2].map((i) => (<div key={i} className="bg-white p-[0.6em] text-center text-[0.75em]">Chart {i + 1}<div className="mx-auto mt-[0.6em] aspect-square w-3/4 rounded-full" style={{ background: "conic-gradient(#e33 0 22%,#3a3 0 41%,#33e 0 63%,#ea3 0 78%,#a3a 0)" }} /></div>))}
          <div className="col-span-3 bg-white p-[0.6em] text-[0.7em]">
            {Array.from({ length: 9 }, (_, i) => (<div key={i} className="grid grid-cols-6 border-b border-[#bbb] py-[0.25em]"><span>TXN-00{i}91</span><span>04/1{i}</span><span>ACCT {4100 + i * 7}</span><span>DEBIT</span><span>{(1290.5 * (i + 2)).toFixed(2)}</span><span className="text-[#c00]">PENDING</span></div>))}
          </div>
        </div>
      </div>
    </Surface>
  );
}

export function CommerceDesktop() {
  return (
    <Surface kind="desktop" className="bg-[#fbf8f2] text-[#21160c]">
      <div className="flex items-center justify-between px-[2.4em] py-[1.2em]"><b className="text-[1.4em]">HARVEST SUPPLY</b><div className="flex gap-[0.5em]"><Chip bg="#f1eadc" fg="#21160c">1 Slot</Chip><Chip bg="#21160c" fg="#f2be5c">2 Review</Chip><Chip bg="#f1eadc" fg="#21160c">3 Pay</Chip></div></div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_1fr]">
        <div className="px-[2.4em]">
          <div className="flex justify-between bg-[#f1eadc] p-[1em]"><span>Delivery Thursday, 07:00 to 09:00</span><b className="underline">Change</b></div>
          {[["room", "Linen napkins, 40 pack", "€64.00"], ["packaging", "House roast coffee, 6 kg", "€118.00"], ["travel", "Seasonal citrus crate", "€32.50"], ["poster", "Printed menu boards, 3", "€41.00"]].map(([img, a, b]) => (
            <div key={a} className="flex items-center gap-[1.4em] border-b border-[#e2d6bf] py-[0.9em]"><div className="h-[4.4em] w-[6em] shrink-0 overflow-hidden"><Photo id={img} className="h-full w-full" /></div><div className="flex-1"><b>{a}</b><div className="text-[0.85em] text-[#2f6b43]">In stock</div></div><b className="tabular-nums">{b}</b></div>
          ))}
        </div>
        <div className="flex flex-col bg-[#21160c] p-[2em] text-[#fbf8f2]"><span className="text-[#f2be5c]">Order total</span><b className="text-[3.4em] tabular-nums">€267.40</b>
          {[["Goods", "€255.50"], ["Delivery", "€9.00"], ["Service", "€2.90"]].map(([a, b]) => <div key={a} className="flex justify-between border-b border-[#4a3b2a] py-[0.8em]"><span>{a}</span><b className="tabular-nums">{b}</b></div>)}
          <div className="mt-auto bg-[#f2be5c] py-[1.1em] text-center text-[1.2em] font-extrabold text-[#21160c]">Pay €267.40</div>
        </div>
      </div>
    </Surface>
  );
}

export function CommerceLegacy() {
  return (
    <Surface kind="desktop" className="bg-white text-[#222]">
      <div className="bg-[#2c7a2c] px-[1em] py-[0.4em] text-center text-[0.8em] text-white">!!! FREE DELIVERY ON SELECTED ITEMS — SIGN UP FOR OUR NEWSLETTER — CLICK HERE !!!</div>
      <div className="flex justify-between p-[1em]"><b className="font-serif text-[1.6em] text-[#2c7a2c]">Harvest Supply Co.</b><span className="text-[0.8em] text-[#00c] underline">Home | Shop | Cart | Account | Help | Blog</span></div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_1fr_0.7fr] gap-[0.8em] px-[1em] pb-[1em]">
        <div className="border border-[#ccc] p-[1em] text-[0.8em]"><b>Billing details</b>{["Company", "VAT number", "First name", "Middle name", "Last name", "Address 1", "Address 2", "County", "Postcode", "Phone", "Fax"].map((f) => <div key={f} className="mt-[0.35em] flex gap-[0.6em]"><span className="w-[8em]">{f}*</span><i className="h-[1.4em] flex-1 border border-[#999]" /></div>)}</div>
        <div className="border border-[#ccc] p-[1em] text-[0.8em]"><b>Your cart</b>{["Napkins (40)", "Coffee 6kg", "Citrus", "Boards"].map((f) => <div key={f} className="flex justify-between border-b py-[0.8em]"><span>{f}</span><span className="text-[#00c] underline">remove</span></div>)}<div className="mt-[1em] text-[#c00]">Delivery calculated at final step</div><div className="mt-[1em] bg-[#ddd] p-[0.6em] text-center">Apply coupon</div><div className="mt-[0.6em] bg-[#ff8c00] p-[0.6em] text-center text-white">Continue to step 2 of 6</div></div>
        <div className="flex flex-col gap-[0.6em]"><div className="min-h-0 flex-1 overflow-hidden"><Photo id="room" className="h-full w-full" /></div><div className="bg-[#ffef7a] p-[0.8em] text-center font-bold">50% OFF MUGS</div><div className="bg-[#e33] p-[0.8em] text-center font-bold text-white">JOIN CLUB</div></div>
      </div>
    </Surface>
  );
}
