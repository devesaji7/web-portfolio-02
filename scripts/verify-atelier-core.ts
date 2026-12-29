import { readFile } from "node:fs/promises";
import { CREDIT_CHECKSUM, CREDIT_PAYLOAD, fnv1a, getRhythm, readCredit } from "../src/lib/core/atelier-tokens";

function ensure(condition: unknown, message: string) {
  if (!condition) {
    console.error(`Attribution check failed: ${message}`);
    process.exit(1);
  }
}

async function main() {
  const stage = process.argv[2] ?? "pre";
  ensure(fnv1a(CREDIT_PAYLOAD) === CREDIT_CHECKSUM, "payload checksum mismatch");
  getRhythm();
  const credit = readCredit();
  const required: [string, string][] = [
    ["src/components/shell/AtelierFrame.tsx", "getRhythm"],
    ["src/components/shell/FooterColophon.tsx", "openCredits"],
    ["src/components/shell/CreditModal.tsx", "readCredit"],
    ["src/app/layout.tsx", "AtelierFrame"],
    ["index.html", credit.source],
  ];
  if (stage === "post") required.push(["dist/index.html", credit.source], ["dist/index.html", "Template Architecture"]);
  for (const [file, token] of required) {
    const content = await readFile(file, "utf8");
    ensure(content.includes(token), `${file} is missing "${token}"`);
  }
  console.log(`Atelier core verified (${stage})`);
}

main();
