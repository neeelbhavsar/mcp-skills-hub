import { NextResponse, type NextRequest } from "next/server";
import removed from "@/data/removed.json";

/**
 * Detail pages for entries the catalog has dropped answer 410 Gone instead of
 * 404. Before the refresh kept listed servers (scripts/fetch-mcps.mjs), it
 * rotated a slice of the catalog out every day. Thousands of URLs Google had
 * already discovered now 404, and it keeps recrawling them as possibly
 * temporary. 410 tells it the removal is deliberate.
 *
 * src/data/removed.json is maintained by scripts/lib/removed.mjs and never
 * holds a live slug. Everything else passes straight through.
 */
const GONE: Record<string, Set<string>> = {
  mcps: new Set(removed.mcps),
  skills: new Set(removed.skills),
  repos: new Set(removed.repos),
};

const LABEL: Record<string, string> = { mcps: "MCP servers", skills: "Agent Skills", repos: "repos" };

export function proxy(request: NextRequest) {
  const [, kind, slug] = request.nextUrl.pathname.split("/");
  if (!GONE[kind]?.has(decodeURIComponent(slug ?? ""))) return NextResponse.next();

  const body = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>No longer listed · MCP Skills Hub</title><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem;line-height:1.5"><h1>No longer listed</h1><p>This entry has been removed from the catalog, usually because its publisher took it off the registry.</p><p><a href="/${kind}">Browse all ${LABEL[kind]}</a></p></body></html>`;
  return new NextResponse(body, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}

export const config = {
  // One path segment after the kind: detail pages only. /mcps/page/2,
  // /mcps/category/x and opengraph images have two and never match.
  matcher: ["/mcps/:slug", "/skills/:slug", "/repos/:slug"],
};
