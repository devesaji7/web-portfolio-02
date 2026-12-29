import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faSliders } from "@fortawesome/free-solid-svg-icons";
import { readCredit } from "@/lib/core/atelier-tokens";
import { useDialog } from "@/lib/hooks";
import { Logo } from "../ui/Icons";

export function CreditModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog(open, onClose);
  if (!open) return null;
  const credit = readCredit();
  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Template credits" className="fixed inset-0 z-[95] overflow-auto bg-brand p-5 text-on-brand">
      <div className="pop-in mx-auto flex min-h-full max-w-lg flex-col justify-center gap-6 py-6">
        <div className="flex items-center gap-4">
          <Logo className="h-16 w-16" />
          <div className="min-w-0">
            <p className="display text-3xl">{credit.name}</p>
            <p className="font-mono text-xs opacity-75">{credit.handle}</p>
          </div>
        </div>
        <div className="flex items-center gap-1" aria-hidden="true"><i className="h-4 w-6 bg-accent" /><i className="h-4 flex-1 bg-accent" /></div>
        <p>{credit.template} is open source.</p>
        <p className="justify-self-start self-start bg-white/10 px-3 py-1.5 font-mono text-xs">MIT License</p>
        <div className="flex flex-wrap gap-2">
          <a className="btn btn-accent" href={credit.source} target="_blank" rel="noreferrer noopener"><FontAwesomeIcon icon={faGithub} /> Use This Template</a>
          <a className="btn bg-white/10" href={credit.studio} target="_blank" rel="noreferrer noopener"><FontAwesomeIcon icon={faSliders} /> Open Config Studio</a>
          <button className="btn bg-white/10" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
