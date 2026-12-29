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
  {
    // Registry: io.github.CharlesHarry7/aivd-ai-video — published 2026-12-25,
    // after the last import. The repo holds only the server descriptor.
    qualifiedName: "io.github.CharlesHarry7/aivd-ai-video",
    name: "aivd.ai",
    category: "Design & Media",
    description:
      "Read-only facts about AI video models such as Kling, Sora, Veo, Hailuo, Seedance, Wan and Vidu: list and compare them, estimate a clip's cost in credits and US dollars, and get workflow guides. No account or API key needed.",
    repository: "https://github.com/CharlesHarry7/aivd-ai-mcp",
    homepage: "https://aivd.ai",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://aivd.ai/api/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: com.linkedcamp/mcp — past the registry page cap. The repo holds
    // client configs and docs only, so its MIT licence does not cover the server.
    qualifiedName: "com.linkedcamp/mcp",
    name: "LinkedCamp",
    category: "Marketing & Social",
    description:
      "Run LinkedIn and email outreach from your assistant: build campaigns and sequences, work the unified inbox, manage leads and pull analytics and client reports. Hosted server; sign in with OAuth or send an API key. Needs a paid LinkedCamp Pro or Agency plan, with a 14-day trial.",
    repository: "https://github.com/LinkedCamp/linkedcamp-mcp",
    homepage: "https://docs.linkedcamp.com/mcp/overview",
    license: null,
    remotes: [
      {
        type: "streamable-http",
        url: "https://mcp.linkedcamp.com/mcp",
        headers: [
          {
            name: "X-Api-Key",
            description: "Optional: your LinkedCamp API key, from Settings → Integrations (OAuth sign-in otherwise)",
            required: false,
            secret: true,
            format: null,
          },
        ],
      },
    ],
    packages: [],
  },
  {
    // Not on the registry — submitted by the Peeve team. Sign-in is OAuth only.
    qualifiedName: "ai.peeve/mcp",
    name: "Peeve",
    category: "Productivity",
    description:
      "Work in Peeve, an AI customer support agent, with your own role: answer and resolve hand-offs, look up a customer's history, work leads, check help-desk connectors such as Zendesk, Freshdesk and Intercom, and manage your team and settings. Hosted server; sign in with your Peeve account. On every plan, trial included.",
    repository: null,
    homepage: "https://docs.peeve.ai/mcp/overview",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://mcp.peeve.ai/mcp", headers: [] }],
    packages: [],
    source: "Publisher submission",
  },
  {
    // Registry: com.instaseer/mcp — past the registry page cap. No public repo.
    qualifiedName: "com.instaseer/mcp",
    name: "Instaseer",
    category: "Marketing & Social",
    description:
      "Read the Instagram reports saved in your Instaseer account: compare accounts' posting patterns and engagement, with links back to the source posts. Hosted server; sign in with OAuth or send an Instaseer API key.",
    repository: null,
    homepage: "https://www.instaseer.com/mcp",
    license: null,
    remotes: [
      {
        type: "streamable-http",
        url: "https://www.instaseer.com/mcp",
        headers: [
          {
            name: "Authorization",
            description: "Optional: Bearer <your Instaseer API key> (OAuth sign-in otherwise)",
            required: false,
            secret: true,
            format: null,
          },
        ],
      },
    ],
    packages: [],
  },
  {
    // Registry: io.github.leadsets/leadsets — past the registry page cap. The
    // repo holds connection guides only, so its MIT licence does not cover the
    // server.
    qualifiedName: "io.github.leadsets/leadsets",
    name: "Leadsets",
    category: "Marketing & Social",
    description:
      "B2B contact data for agents: search people and companies, enrich either, verify email addresses, scrape company websites and job listings, and check your usage. Hosted server; sign in with OAuth or send a Leadsets API key. Paid plans from $29/month; the free plan includes 1,000 enrichments and 100 search records.",
    repository: "https://github.com/leadsets/leadsets-mcp",
    homepage: "https://www.leadsets.ai/docs/mcp",
    license: null,
    remotes: [
      {
        type: "streamable-http",
        url: "https://mcp.leadsets.ai",
        headers: [
          {
            name: "Authorization",
            description: "Optional: Bearer ls_live_… API key from the Leadsets dashboard (OAuth sign-in otherwise)",
            required: false,
            secret: true,
            format: null,
          },
        ],
      },
    ],
    packages: [],
  },
  {
    // Registry: io.github.brentmelsom1005-max/dryvn-pro — published
    // 2026-12-18, after the last import. The repo holds setup docs and the
    // manifest, with no licence file.
    qualifiedName: "io.github.brentmelsom1005-max/dryvn-pro",
    name: "Dryvn Pro",
    category: "Productivity",
    description:
      "Business management for trades and contractors: check customers, jobs, crew schedules and unpaid invoices, and draft quotes, tasks and customer follow-ups for your review. Hosted server; sign in to Dryvn Pro with OAuth. Paid subscription after a 30-day free trial.",
    repository: "https://github.com/brentmelsom1005-max/dryvn-pro-mcp",
    homepage: "https://dryvn.ca",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://api.dryvn.ca/mcp", headers: [] }],
    packages: [],
  },
  {
    // Not on the registry — submitted by the Health Vietnam project. The repo's
    // CC-BY-4.0 licence covers the directory content, not the hosted server.
    qualifiedName: "com.healthvietnam/mcp",
    name: "Health Vietnam",
    category: "Health & Science",
    description:
      "Read-only medical reference: search guides in eight languages, explore a medical knowledge graph and run validated clinical calculators such as BMI with WHO Asia-Pacific cut-offs, CKD-EPI 2021 eGFR, FIB-4 and HbA1c. For information only, not diagnosis. No account or API key needed.",
    repository: "https://github.com/healthvietnam/healthvietnam.com",
    homepage: "https://healthvietnam.com/ai-agent",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://healthvietnam.com/mcp", headers: [] }],
    packages: [],
    source: "Publisher submission",
  },
  {
    // Registry: io.github.apimaster-ai/apimaster-mcp — published 2026-12-27,
    // after the last import. The repo's MIT source is a separate local stdio
    // connector that is not on npm; the publisher asked for the hosted server,
    // so the listing is remote-only and the licence stays null.
    qualifiedName: "io.github.apimaster-ai/apimaster-mcp",
    name: "APIMaster",
    category: "Design & Media",
    description:
      "Generate images and videos with the models on your APIMaster account: list available models, generate a storyboard frame, start a video render and fetch a job by its ID after reconnecting. Hosted server; sign in with OAuth. Generation spends your APIMaster balance.",
    repository: "https://github.com/apimaster-ai/apimaster-mcp",
    homepage: "https://apimaster.ai/mcp/setup",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://apimaster.ai/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: ai.gradually.mcp/benchmarks — 1.0.1 published 2026-12-21,
    // after the last import. The repo's MIT licence covers the listing
    // metadata only; the server and benchmark data are private.
    qualifiedName: "ai.gradually.mcp/benchmarks",
    name: "Gradually AI Benchmarks",
    category: "AI & Memory",
    description:
      "Compare up to five language models by Gradually Meta-Score, overall or in areas such as coding and reasoning, and look up GraduallyBench results for tasks such as image generation and speech. Read-only hosted server; no account or API key needed.",
    repository: "https://github.com/blogmojo/gradually-connectors",
    homepage: "https://www.gradually.ai/",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://mcp.gradually.ai/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: com.whichprogram.www/whichprogram — published 2026-12-22,
    // after the last import. The repo holds client configs only.
    qualifiedName: "com.whichprogram.www/whichprogram",
    name: "whichprogram",
    category: "Marketing & Social",
    description:
      "Search affiliate programs by brand, country or network, inspect an offer, and compare commissions, payout terms and cookie windows for two to four programs. English and German. Read-only hosted server; no account or API key needed.",
    repository: "https://github.com/blogmojo/whichprogram-connectors",
    homepage: "https://www.whichprogram.com/en",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://www.whichprogram.com/mcp", headers: [] }],
    packages: [],
  },
  {
    // Registry: com.bitpont/mcp — past the registry page cap. No public repo;
    // the homepage is the setup guide, as the publisher asked.
    qualifiedName: "com.bitpont/mcp",
    name: "Bitpont",
    category: "Finance & Data",
    description:
      "Onchain finance gateway: check token identities, compare swap and bridge routes, plan multi-step actions and look up a transfer or ticket. Public reads need no API key or wallet; transactions are only prepared, and you authorize them in your own wallet.",
    repository: null,
    homepage: "https://www.bitpont.com/help/ai-agents/connect-bitpont-mcp/",
    license: null,
    remotes: [{ type: "streamable-http", url: "https://www.bitpont.com/api/v1/mcp", headers: [] }],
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
    // Lets lib/indexable.ts keep these pages indexed: they were asked for,
    // even when an auth-walled server with no public repo leaves them thin.
    curated: true,
    updatedAt: null,
  }));

  log(`curated servers: ${out.length}`);
  return out;
}
