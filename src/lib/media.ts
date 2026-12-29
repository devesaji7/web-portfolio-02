const files = import.meta.glob("../assets/media/*.{webp,jpg,png,svg}", {
  eager: true,
  query: "?inline",
  import: "default",
}) as Record<string, string>;

const library: Record<string, string> = {};
for (const [path, data] of Object.entries(files)) {
  const name = path.split("/").pop()!.replace(/\.[^.]+$/, "");
  library[name] = data;
}

export function media(key: string): string {
  return library[key] ?? key;
}
