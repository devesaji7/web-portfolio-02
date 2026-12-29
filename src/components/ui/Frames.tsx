import type { ReactNode } from "react";

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`phone-frame ${className}`} style={{ containerType: "inline-size" }}>
      <div className="phone-body">
        <div className="phone-screen">
          {children}
          <span className="phone-island" />
        </div>
      </div>
    </div>
  );
}

export function BrowserFrame({ children, url }: { children: ReactNode; url?: string }) {
  return (
    <div className="browser-frame">
      <div className="flex items-center gap-1.5 bg-[#1d1f23] px-3 py-2">
        <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <i className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-[10px] text-[#9aa]">{url ?? "preview"}</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-white">{children}</div>
    </div>
  );
}
