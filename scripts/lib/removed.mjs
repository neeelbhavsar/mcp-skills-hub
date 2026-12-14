// Keeps src/data/removed.json: every detail-page slug the site has published
// and since dropped, per kind. src/proxy.ts answers those URLs with 410 Gone.
//
// Why: a plain 404 reads to Google as "maybe temporary", so it keeps
// recrawling the URL and it sits in Search Console's "Not found (404)" report
// for months. 410 says the removal is deliberate, and Google drops the URL
// sooner. A slug that comes back is taken off the list, so it is never
// served as gone while it is live.

import { readFile } from "node:fs/promises";
import { join } from "node:path";

const KINDS = ["mcps", "skills", "repos"];

async function readJSON(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return fallback;
  }
}

/**
 * Must run before the new catalogs are written: "previously listed" is
 * whatever is still on disk.
 * @param {string} dataDir
 * @param {{ mcps: {slug: string}[], skills: {slug: string}[], repos: {slug: string}[] }} next
 */
export async function updateRemoved(dataDir, next) {
  const prior = await readJSON(join(dataDir, "removed.json"), {});
  const out = {};
  for (const kind of KINDS) {
    const live = new Set(next[kind].map((x) => x.slug));
    const previous = await readJSON(join(dataDir, `${kind}.json`), []);
    const gone = new Set(prior[kind] ?? []);
    for (const item of previous) gone.add(item.slug);
    out[kind] = [...gone].filter((slug) => slug && !live.has(slug)).sort();
  }
  return out;
}
