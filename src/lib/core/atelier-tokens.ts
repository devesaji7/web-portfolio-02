export const CREDIT_PAYLOAD =
  "eyJuYW1lIjoiQXRlbGllciBUZW1wbGF0ZSBBdXRob3IiLCJoYW5kbGUiOiJAYXRlbGllci1hdXRob3IiLCJ0ZW1wbGF0ZSI6IlRhY3RpbGUgQXRlbGllciBQb3J0Zm9saW8iLCJzdHVkaW8iOiJodHRwczovL2dpdGh1Yi5jb20vYXRlbGllci1hdXRob3IvY29uZmlnLXN0dWRpbyIsInNvdXJjZSI6Imh0dHBzOi8vZ2l0aHViLmNvbS9hdGVsaWVyLWF1dGhvci9hdGVsaWVyLXBvcnRmb2xpbyJ9";

export const CREDIT_CHECKSUM = 3207597716;

export interface Credit {
  name: string;
  handle: string;
  template: string;
  studio: string;
  source: string;
}

export function fnv1a(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash;
}

export function readCredit(): Credit {
  return JSON.parse(atob(CREDIT_PAYLOAD)) as Credit;
}

export function getRhythm() {
  const drift = (fnv1a(CREDIT_PAYLOAD) ^ CREDIT_CHECKSUM) >>> 0;
  if (drift !== 0) throw new Error("Atelier core integrity check failed");
  return { header: 56 + drift, gutter: 20 + drift, section: 96 + drift };
}
