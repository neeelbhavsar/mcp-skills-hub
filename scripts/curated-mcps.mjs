// Hand-curated MCP servers.
//
// Why this exists: the official registry fetch is paged and capped, and a lot
// of registry entries omit `repository`, so the server arrives with no stars,
// no maintenance signal and no README. Entries listed here are published on the
// registry but were either past the page cap or too thin to be useful, so the
// missing fields are filled in by hand.
//
// These are merged ahead of the registry results in fetch-mcps.mjs, so a
// curated record wins the slug dedupe while the normal enrichment pass
// (repoMeta, README, tool probe) still runs over it.
//
// Keep this list short. For servers on the official registry, `qualifiedName`
// must match the registry's reverse-DNS name so the generated install configs
// line up with what publishers document. A publisher may also ask directly for
// a server that is not on the registry; those use the reverse-DNS of the
// publisher's own domain and set `source` so the card doesn't claim a registry
// listing that doesn't exist.

import { log } from "./lib/util.mjs";
import { slugify } from "./lib/util.mjs";

const CURATED = [
  {
    // Registry: io.github.worklittle/jobs — requested via issue #1.
    qualifiedName: "io.github.worklittle/jobs",
    name: "Worklittle Jobs",
    category: "Productivity",
    description:
      "Search over 4 million jobs with visa, salary and distance filters, swipe to apply from your AI app, and save roles to a Worklittle account.",
    repository: "https://github.com/worklittle/jobs-mcp",
    homepage: "https://docs.worklittle.com/mcp",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://mcp.worklittle.com/", headers: [] }],
    packages: [],
  },
  {
    // Not on the registry — submitted by the xmcp team. The `xmcp` npm package
    // is the framework, not this server, so it must stay remote-only: an
    // `npx xmcp` config would launch the wrong thing.
    qualifiedName: "dev.xmcp/xmcp",
    name: "xmcp",
    category: "Docs & Knowledge",
    description:
      "Read-only search over the xmcp TypeScript framework's guides and API docs: query the documentation or fetch a page by its ID. No account or API key needed.",
    repository: "https://github.com/basementstudio/xmcp",
    homepage: "https://xmcp.dev",
    license: "MIT",
    remotes: [{ type: "streamable-http", url: "https://xmcp.dev/mcp", headers: [] }],
    packages: [],
    source: "Publisher submission",
  },
  {
    // Registry: com.xquik/mcp — published, but past the registry page cap.
    qualifiedName: "com.xquik/mcp",
    name: "Xquik",
    category: "Marketing & Social",
    description:
      "Search X (Twitter) posts, export followers and replies, look up profiles, analyze post sentiment and monitor accounts with signed webhooks. Paid, usage-based service; not affiliated with X Corp.",
    repository: "https://github.com/Xquik-dev/x-twitter-scraper",
    homepage: "https://xquik.com",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://xquik.com/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: dev.datacircle/datacircle — past the registry page cap.
    qualifiedName: "dev.datacircle/datacircle",
    name: "Datacircle",
    category: "Marketing & Social",
    description:
      "Compare go-to-market (GTM) data APIs: list the APIs Datacircle tracks and search their plans and providers, best match first. Open to anyone, no API key.",
    repository: null,
    homepage: "https://datacircle.dev",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://api.datacircle.dev/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: io.corpusiq/multi-source-mcp — past the registry page cap. The
    // linked repo holds only the published manifest; the server is closed source.
    qualifiedName: "io.corpusiq/multi-source-mcp",
    name: "CorpusIQ",
    category: "Finance & Data",
    description:
      "One read-only endpoint over 40+ business systems, including QuickBooks, Shopify, Stripe, GA4, Google Ads, HubSpot, Salesforce, Klaviyo, Notion and Slack, with a source citation on each figure. Accounts connect through OAuth.",
    repository: "https://github.com/CorpusIQ/mcp-manifest",
    homepage: "https://www.corpusiq.io/docs/",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://mcp2.corpusiq.io/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: cloud.dchub/mcp-server — past the registry page cap. The record
    // also lists the `dchub-mcp-server` npm package, but the publisher asked
    // for the hosted endpoint, and a package would take precedence in launchFor.
    qualifiedName: "cloud.dchub/mcp-server",
    name: "DC Hub",
    category: "Finance & Data",
    description:
      "Data for data-center site selection: the daily Data Center Power Index of grid-power availability across 300+ markets, plus grid, interconnection, energy, market and facility search. Each result carries its source and as-of date. Free to start.",
    repository: "https://github.com/azmartone67/dchub-mcp-server",
    homepage: "https://dchub.cloud",
    license: "MIT",
    remotes: [{ type: "streamable-http", url: "https://dchub.cloud/mcp", headers: [] }],
    packages: [],
  },
  {
    // Not on the registry — submitted by vostride. The server runs through the
    // project's own agent-qa CLI, matching the entry `agent-qa init` writes.
    qualifiedName: "com.vostride/agent-qa",
    name: "agent-qa",
    category: "Dev Tools & Git",
    description:
      "Natural-language QA for web, Android and iOS from your coding agent, with a memory of past runs that keeps checked facts and retires stale ones. Runs locally: needs Node.js 24+, agent-qa installed and initialised in the project, and model access.",
    repository: "https://github.com/vostride/agent-qa",
    homepage: "https://vostride.com",
    license: "FSL-1.1-ALv2",
    remotes: [],
    packages: [
      {
        registryType: "npm",
        identifier: "agent-qa",
        version: "0.3.9",
        transport: "stdio",
        args: ["--config", "agent-qa.config.yaml", "mcp"],
      },
    ],
    source: "Publisher submission",
  },
  {
    // Registry: io.github.nymphar-ai/lead-scorer — past the registry page cap.
    // The repo holds the client config and skills; the service is proprietary.
    qualifiedName: "io.github.nymphar-ai/lead-scorer",
    name: "Lead Scorer",
    category: "Marketing & Social",
    description:
      "Shared B2B marketing and sales workspace: monitor posts and comments, schedule approved LinkedIn content, score prospects, draft outreach and track opportunities through closing. Hosted server; sign in with OAuth. Proprietary licence.",
    repository: "https://github.com/nymphar-ai/lead-scorer-plugin",
    homepage: "https://lead-scorer.com/docs/mcp",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://mcp.lead-scorer.com/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: io.improvado/mcp — past the registry page cap. The linked repo
    // holds setup docs only, so its MIT licence does not describe the server.
    qualifiedName: "io.improvado/mcp",
    name: "Improvado",
    category: "Marketing & Social",
    description:
      "Query the advertising, analytics and CRM data you have connected to Improvado. Hosted server; sign in to your Improvado account with OAuth.",
    repository: "https://github.com/tekliner/improvado-mcp",
    homepage: "https://improvado.io/docs-section-topic/improvado-mcp",
    license: null,
    remotes: [
      {
        type: "streamable-http",
        url: "https://ai.improvado.io/experimental/agent/api/mcp-customer/v1/invoke/",
        headers: [],
      },
    ],
    packages: [],
  },
  {
    // Registry: io.github.cooldk/kunavo-mcp — past the registry page cap. The
    // registry lists only the stdio package; the README also documents a
    // self-hosted HTTP mode, which has no public endpoint to list here.
    qualifiedName: "io.github.cooldk/kunavo-mcp",
    name: "Kunavo",
    category: "AI & Memory",
    description:
      "Adapter for the Kunavo AI API gateway: list models with live prices, run chat and image, video and music generation, poll media tasks, and read the key's usage and balance. Open source; generation is paid and needs a Kunavo API key with prepaid balance. Node.js 20.3+.",
    repository: "https://github.com/cooldk/kunavo-mcp",
    homepage: "https://kunavo.com",
    license: "MIT",
    remotes: [],
    packages: [
      {
        registryType: "npm",
        identifier: "kunavo-mcp",
        version: "0.1.0",
        transport: "stdio",
        env: [
          {
            name: "KUNAVO_API_KEY",
            description: "Your Kunavo API key (it starts with sk-kn-), from https://kunavo.com/app/keys",
            required: true,
            secret: true,
            format: null,
          },
          {
            name: "KUNAVO_BASE_URL",
            description: "The API's base URL. Leave unset to use https://api.kunavo.com/v1",
            required: false,
            secret: false,
            format: null,
          },
        ],
      },
    ],
  },
  {
    // Registry: gg.mint.mcp/mcp — published 2026-11-17, after the last import.
    qualifiedName: "gg.mint.mcp/mcp",
    name: "Mint",
    category: "Design & Media",
    description:
      "Browse your Mint 3D assets, check generation status, and generate or revise static textured 3D models. Hosted server; account actions sign in with OAuth and generation spends Mint Credits.",
    repository: null,
    homepage: "https://mcp.mint.gg",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://mcp.mint.gg/mcp", headers: [] }],
    packages: [],
  },
  {
    // Not on the registry — submitted by Akii Technologies, Revenue Scout's
    // publisher. Auth is a scoped API key sent as a bearer token.
    qualifiedName: "ai.revenuescout/mcp",
    name: "Revenue Scout",
    category: "Marketing & Social",
    description:
      "Social prospecting: inspect vetted leads, their source posts and saved activity for the brands you choose. Hosted server; create a scoped API key in Revenue Scout settings. Available on every plan, including Free; actions that use credits cost the same as in the app.",
    repository: null,
    homepage: "https://revenuescout.ai/product/agents",
    license: null,
    remotes: [
      {
        type: "streamable-http",
        url: "https://revenuescout.ai/api/mcp",
        headers: [
          {
            name: "Authorization",
            description: "Bearer <your Revenue Scout API key>, created in Revenue Scout settings.",
            required: true,
            secret: true,
            format: null,
          },
        ],
      },
    ],
    packages: [],
    source: "Publisher submission",
  },
  {
    // Registry: gg.transformer/transformer — past the registry page cap. The
    // registry also lists a no-auth /mcp/public endpoint for read-only creator
    // valuation; the full endpoint comes first so it is the one configs use.
    qualifiedName: "gg.transformer/transformer",
    name: "Transformer.gg",
    category: "Marketing & Social",
    description:
      "Marketplace for sponsored posts on X: find creators who fit your product with a suggested price for each, send offers, and pay only once an accepted post is live with X's Paid partnership label. Offers carry tracked links. Free to join, 20% fee on paid offers; sign in with OAuth or a workspace API key.",
    repository: "https://github.com/NBV-AppFactory/transformer-mcp",
    homepage: "https://transformer.gg/docs",
    license: "MIT",
    remotes: [
      {
        type: "streamable-http",
        url: "https://transformer.gg/mcp",
        headers: [
          {
            name: "Authorization",
            description: "Optional: Bearer tf_live_… workspace key for headless agents (OAuth sign-in otherwise)",
            required: false,
            secret: true,
            format: null,
          },
        ],
      },
      { type: "streamable-http", url: "https://transformer.gg/mcp/public", headers: [] },
    ],
    packages: [],
  },
];

export async function fetchCuratedMCPs() {
  const out = CURATED.map((c) => ({
    id: `mcp:${slugify(c.qualifiedName)}`,
    name: c.name,
    qualifiedName: c.qualifiedName,
    slug: slugify(c.qualifiedName),
    description: c.description,
    category: c.category,
    repository: c.repository,
    homepage: c.homepage || c.repository,
    packages: c.packages || [],
    remotes: c.remotes || [],
    tools: [],
    license: c.license ?? null,
    stars: null,
    source: c.source || "MCP Registry",
    updatedAt: null,
  }));

  log(`curated servers: ${out.length}`);
  return out;
}
