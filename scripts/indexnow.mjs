// Submit the site's URLs to IndexNow (Bing, Yandex, Naver, Seznam, Yep) after a deploy so changed
// pages are crawled within hours instead of waiting for the next scheduled crawl. Google ignores it.
//
//   node scripts/indexnow.mjs                      # every URL in out/sitemap.xml
//   node scripts/indexnow.mjs /insights/some-post  # only the given paths or URLs
//
// The key is proven by a file at https://<host>/<key>.txt that contains the key, so it lives in
// public/ and is public by design. Set INDEXNOW_SKIP=1 to turn the ping off for a run.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vexilatech.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10_000;

if (process.env.INDEXNOW_SKIP) {
  console.log("indexnow: skipped (INDEXNOW_SKIP is set)");
  process.exit(0);
}

const host = new URL(SITE_URL).host;
const key = process.env.INDEXNOW_KEY ?? (await findKeyFile());
if (!key) {
  console.error("indexnow: no key. Add public/<key>.txt containing the key, or set INDEXNOW_KEY.");
  process.exit(1);
}

const urls = process.argv.length > 2 ? process.argv.slice(2).map(toAbsolute) : await urlsFromSitemap();
if (urls.length === 0) {
  console.log("indexnow: nothing to submit");
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${SITE_URL.replace(/\/$/, "")}/${key}.txt`,
    urlList: urls.slice(0, MAX_URLS),
  }),
});

// 200 = accepted, 202 = accepted but the key file has not been validated yet (normal right after
// a deploy). Anything else is a real problem: 400 bad request, 403 key mismatch, 422 URLs not on
// this host, 429 too many requests.
if (res.status === 200 || res.status === 202) {
  console.log(`indexnow: submitted ${urls.length} URL(s) for ${host} (HTTP ${res.status})`);
} else {
  console.error(`indexnow: HTTP ${res.status} ${res.statusText}`, (await res.text()).trim());
  // Never fail the deploy over a search-engine ping.
}

async function findKeyFile() {
  const files = await readdir("public");
  for (const f of files) {
    const m = /^([a-f0-9]{8,128})\.txt$/i.exec(f);
    if (!m) continue;
    const body = (await readFile(join("public", f), "utf8")).trim();
    if (body === m[1]) return body;
  }
  return undefined;
}

async function urlsFromSitemap() {
  let xml;
  try {
    xml = await readFile(join("out", "sitemap.xml"), "utf8");
  } catch {
    console.error("indexnow: out/sitemap.xml not found. Run `npm run build` first.");
    process.exit(1);
  }
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

function toAbsolute(p) {
  return p.startsWith("http") ? p : new URL(p, SITE_URL).toString();
}
