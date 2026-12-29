import { createHash } from "node:crypto";
import { lookup, type LookupAddress } from "node:dns";
import { mkdir, writeFile } from "node:fs/promises";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import sharp from "sharp";
import { portfolioConfig } from "../config/portfolio.config";

const blocked = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked.addSubnet(net, bits, "ipv4");

const globalSix = new BlockList();
globalSix.addSubnet("2000::", 3, "ipv6");
const blockedSix = new BlockList();
blockedSix.addSubnet("2001:db8::", 32, "ipv6");
blockedSix.addSubnet("2002::", 16, "ipv6");
blockedSix.addSubnet("2001::", 32, "ipv6");

function isPublic(address: string) {
  const family = isIP(address);
  if (family === 4) return !blocked.check(address, "ipv4");
  if (family === 6) return globalSix.check(address, "ipv6") && !blockedSix.check(address, "ipv6");
  return false;
}

const safeLookup: LookupFunction = (hostname, options, callback) => {
  lookup(hostname, { all: true }, (error, addresses: LookupAddress[]) => {
    if (error) return callback(error, "", 4);
    if (!addresses.length || addresses.some((a) => !isPublic(a.address))) return callback(new Error(`Blocked address for ${hostname}`), "", 4);
    if (options.all) return (callback as unknown as (e: null, a: LookupAddress[]) => void)(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

function request(target: string, limit: number, hops = 3): Promise<{ body: Buffer; url: string }> {
  const url = new URL(target);
  if (!["http:", "https:"].includes(url.protocol)) return Promise.reject(new Error("Protocol not allowed"));
  if (url.port && !["80", "443"].includes(url.port)) return Promise.reject(new Error("Port not allowed"));
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host) && !isPublic(host)) return Promise.reject(new Error("Blocked address"));
  return new Promise((resolve, reject) => {
    const client = url.protocol === "https:" ? https : http;
    const req = client.get(url, { lookup: safeLookup, signal: AbortSignal.timeout(5000), headers: { "user-agent": "AtelierSync/1.0" } }, (res) => {
      const status = res.statusCode ?? 0;
      if (status >= 300 && status < 400 && res.headers.location) {
        res.resume();
        if (!hops) return reject(new Error("Too many redirects"));
        return resolve(request(new URL(res.headers.location, url).href, limit, hops - 1));
      }
      if (status !== 200) {
        res.resume();
        return reject(new Error(`HTTP ${status}`));
      }
      const chunks: Buffer[] = [];
      let size = 0;
      res.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size > limit) req.destroy(new Error("Response too large"));
        else chunks.push(chunk);
      });
      res.on("end", () => resolve({ body: Buffer.concat(chunks), url: url.href }));
      res.on("error", reject);
    });
    req.on("error", reject);
  });
}

function decode(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function pick(html: string, pattern: RegExp) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

function meta(html: string, key: string) {
  const tag = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${key}["'][^>]*>`, "i"))?.[0] ?? "";
  return pick(tag, /content=["']([^"']*)["']/i);
}

async function cache(source: string, base: string, width: number, fallback: string) {
  if (!source) return fallback;
  try {
    const { body } = await request(new URL(source, base).href, 6_000_000);
    const name = `${createHash("sha1").update(source + base).digest("hex").slice(0, 16)}.webp`;
    await sharp(body, { limitInputPixels: 40_000_000 }).resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`public/cache/projects/${name}`);
    return `cache/projects/${name}`;
  } catch {
    return fallback;
  }
}

async function main() {
  await mkdir("public/cache/projects", { recursive: true });
  await mkdir("generated", { recursive: true });
  const results = [];
  for (const site of portfolioConfig.shippedSites) {
    try {
      const page = await request(site.url, 2_000_000);
      const html = page.body.toString("utf8");
      const icon = pick(html.match(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*>/i)?.[0] ?? "", /href=["']([^"']+)["']/i);
      results.push({
        url: site.url,
        title: decode(meta(html, "og:title") || pick(html, /<title[^>]*>([^<]*)<\/title>/i)) || new URL(site.url).hostname,
        description: decode(meta(html, "description") || meta(html, "og:description")),
        image: await cache(meta(html, "og:image"), page.url, 1200, "travel"),
        favicon: await cache(icon || "/favicon.ico", page.url, 64, ""),
      });
    } catch (error) {
      console.warn(`Using local fallback for ${site.url}: ${(error as Error).message}`);
      results.push({ url: site.url, title: site.customTitle ?? site.url, description: site.customSummary ?? "", image: "travel", favicon: "" });
    }
  }
  await writeFile("generated/projects.json", `${JSON.stringify(results, null, 2)}\n`);
  console.log(`Synced ${results.length} project URL(s)`);
}

main();
