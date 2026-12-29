export const CREDIT_PAYLOAD =
  "eyJuYW1lIjoiU2FqaXRoYSBIZXNoYW4iLCJoYW5kbGUiOiJAaGVzaGFuc2FqaXRoYSIsInRlbXBsYXRlIjoiVGFjdGlsZSBBdGVsaWVyIFBvcnRmb2xpbyIsInN0dWRpbyI6Imh0dHBzOi8vZ2l0aHViLmNvbS9oZXNoYW5zYWppdGhhL2NvbmZpZy1zdHVkaW8iLCJzb3VyY2UiOiJodHRwczovL2dpdGh1Yi5jb20vaGVzaGFuc2FqaXRoYS93ZWItcG9ydGZvbGlvLTAyIn0=";

export const CREDIT_CHECKSUM = 3157223977;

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
