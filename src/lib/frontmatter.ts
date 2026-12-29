export function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const data: Record<string, unknown> = {};
  if (!match) return { data, body: raw };
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(":");
    if (at < 1) continue;
    const key = line.slice(0, at).trim();
    const value = line.slice(at + 1).trim();
    if (/^[[{"]/.test(value) || /^(true|false|\d+)$/.test(value)) {
      try {
        data[key] = JSON.parse(value);
        if (key === "year") data[key] = String(data[key]);
        continue;
      } catch {
        data[key] = value;
        continue;
      }
    }
    data[key] = value;
  }
  return { data, body: raw.slice(match[0].length) };
}
