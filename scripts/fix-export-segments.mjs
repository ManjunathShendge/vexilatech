// Next's static export names prefetch segment files `__next.<segment.path>.txt`, but on Windows it
// joins the segment path with backslashes, so the files land in nested `__next.*` folders and the
// client router's prefetches 404. Flatten them back. No-op on Linux/macOS builds (e.g. Cloudflare).
import { readdir, rename, rm, mkdir } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const out = "out";

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (!e.isDirectory()) continue;
    if (e.name.startsWith("__next.")) await flatten(dir, p);
    else await walk(p);
  }
}

async function flatten(routeDir, root) {
  const files = [];
  const collect = async (d) => {
    for (const e of await readdir(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) await collect(p);
      else files.push(p);
    }
  };
  await collect(root);
  for (const f of files) {
    const name = relative(routeDir, f).split(sep).join(".");
    await mkdir(routeDir, { recursive: true });
    await rename(f, join(routeDir, name));
  }
  await rm(root, { recursive: true, force: true });
}

await walk(out);
