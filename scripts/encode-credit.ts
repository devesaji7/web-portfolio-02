import { fnv1a } from "../src/lib/core/atelier-tokens";

const [name, handle, template, studio, source] = process.argv.slice(2);

if (!source) {
  console.log('Usage: npx tsx scripts/encode-credit.ts "Name" "@handle" "Template" "studioUrl" "sourceUrl"');
  process.exit(1);
}

const payload = btoa(JSON.stringify({ name, handle, template, studio, source }));
console.log(`CREDIT_PAYLOAD = "${payload}"`);
console.log(`CREDIT_CHECKSUM = ${fnv1a(payload)}`);
