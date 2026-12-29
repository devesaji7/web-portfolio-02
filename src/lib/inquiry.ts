import { portfolioConfig } from "../../config/portfolio.config";

export async function sendInquiry(subject: string, message: string, from: string): Promise<"sent" | "mail"> {
  const { inquiry, identity } = portfolioConfig;
  if (inquiry.provider === "web3forms" && inquiry.web3formsKey) {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: inquiry.web3formsKey, subject, message, email: from }),
    });
    if (!response.ok) throw new Error("Request failed");
    return "sent";
  }
  if (inquiry.provider === "formspree" && inquiry.formspreeId) {
    const response = await fetch(`https://formspree.io/f/${inquiry.formspreeId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: subject, message, email: from }),
    });
    if (!response.ok) throw new Error("Request failed");
    return "sent";
  }
  window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  return "mail";
}
