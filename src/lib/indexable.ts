import type { Mcp, Skill } from "./types";

/**
 * Which detail pages are worth putting in front of a crawler.
 *
 * Search Console shows ~2,100 URLs parked as "Discovered / Crawled – currently
 * not indexed", against roughly 1,650 submitted. That is Google judging the
 * site as a whole, not page by page: when a large share of a site's URLs are
 * a registry one-liner plus a generated install block, it stops spending
 * crawl and index on the rest of the site too.
 *
 * A page qualifies when it has something of its own to show: a README of
 * real length, or a tool list (which also feeds the /tools comparison pages).
 * Entries a publisher or a curator added on purpose always qualify, since
 * their pages were asked for. That includes curated registry entries: a
 * hosted server behind sign-in with no public repo (Instaseer) has neither a
 * README nor a probed tool list, yet its publisher asked for the listing.
 *
 * The rest keep working and stay linked as `noindex, follow`, so link equity
 * still flows to the listings. This governs indexing and the sitemap, and
 * both call it so they cannot drift apart, like lib/tool-index.ts. A page
 * becomes indexable on its own the day its README or tools arrive.
 */
const MIN_README_CHARS = 600;

const readmeChars = (x: { readme?: { markdown?: string | null } | null }) => x.readme?.markdown?.length ?? 0;

export function isIndexableMcp(m: Mcp): boolean {
  if (m.source !== "MCP Registry" || m.curated) return true;
  return readmeChars(m) >= MIN_README_CHARS || (m.tools?.length ?? 0) > 0;
}

export function isIndexableSkill(s: Skill): boolean {
  return readmeChars(s) >= MIN_README_CHARS;
}

/** `robots` metadata for a page that should stay out of the index but keep passing links. */
export const NOINDEX_FOLLOW = { robots: { index: false, follow: true } } as const;
