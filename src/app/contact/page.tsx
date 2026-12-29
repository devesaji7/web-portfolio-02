import { useState, type FormEvent } from "react";
import { portfolioConfig } from "../../../config/portfolio.config";
import { PageHead } from "@/components/ui/Section";
import { useClock, useCopy } from "@/lib/hooks";
import { sendInquiry } from "@/lib/inquiry";

const groups = [
  { key: "Scope", options: ["Product Redesign", "0-to-1 MVP UI", "Brand Identity", "Design System Audit"] },
  { key: "Timeline", options: ["Within a month", "1 to 3 months", "Flexible"] },
  { key: "Budget", options: ["Under $5k", "$5k to $15k", "$15k to $40k", "Over $40k"] },
];

export default function ContactPage() {
  const { identity } = portfolioConfig;
  const time = useClock(identity.timezone);
  const { copied, copy } = useCopy();
  const [picked, setPicked] = useState<Record<string, string>>({ Scope: "Product Redesign", Timeline: "1 to 3 months", Budget: "$5k to $15k" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  const message = [`Name: ${name || "-"}`, `Email: ${email || "-"}`, ...groups.map((g) => `${g.key}: ${picked[g.key]}`), "", note].join("\n");
  const subject = `Project brief: ${picked.Scope}`;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("Sending");
    try {
      const result = await sendInquiry(subject, message, email);
      setStatus(result === "sent" ? "Brief sent. You will hear back shortly." : "Your email app should open with the brief filled in.");
    } catch {
      setStatus(`Sending failed. Please email ${identity.email}.`);
    }
  };

  return (
    <>
      <PageHead light="Project brief builder" title="Start a project" lead={identity.availability.label} image="city" />
      <div className="wrap grid gap-10 pt-12 lg:grid-cols-[1.6fr_1fr]">
        <form onSubmit={submit} className="min-w-0 space-y-7">
          {groups.map((g, i) => (
            <fieldset key={g.key}>
              <legend className="mb-2 font-bold"><span className="mr-2 font-mono text-xs text-muted">0{i + 1}</span>{g.key}</legend>
              <div className="flex flex-wrap gap-1">
                {g.options.map((o) => (
                  <button type="button" key={o} className="tab !bg-surface aria-pressed:!bg-accent" aria-pressed={picked[g.key] === o} onClick={() => setPicked({ ...picked, [g.key]: o })}>{o}</button>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field">Your name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label className="field">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
          </div>
          <label className="field">About the project<textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-accent" type="submit">Send brief</button>
            {identity.whatsapp && <a className="btn btn-ink" target="_blank" rel="noreferrer noopener" href={`https://wa.me/${identity.whatsapp}?text=${encodeURIComponent(message)}`}>Send by WhatsApp</a>}
            <button type="button" className="btn btn-ink" onClick={() => copy(message)}>{copied === message ? "Copied" : "Copy brief"}</button>
          </div>
          <p className="text-sm font-semibold" role="status">{status}</p>
        </form>
        <aside className="self-start bg-brand p-6 text-on-brand lg:sticky lg:top-20">
          <p className="kicker">Studio time</p>
          <p className="text-6xl font-extrabold tabular-nums">{time}</p>
          <p className="text-sm opacity-80">{identity.city}</p>
          <button className="btn btn-accent mt-5 w-full justify-center break-all" onClick={() => copy(identity.email)}>{copied === identity.email ? "Copied" : identity.email}</button>
          <p className="kicker mt-6 mb-2">Your brief</p>
          <pre className="bg-white/10 p-3 font-mono text-[11px] break-words whitespace-pre-wrap">{message}</pre>
        </aside>
      </div>
    </>
  );
}
