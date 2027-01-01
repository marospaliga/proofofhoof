export type ChangelogEntry = {
  date: string;
  title: string;
  items: string[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-12-31',
    title: 'Agent discovery, search verification and sharing polish',
    items: [
      'Added a read-only hosted MCP endpoint at /mcp (stateless Streamable HTTP JSON-RPC 2.0 over POST) exposing the same six tools as the bundled local stdio server.',
      'Updated the MCP manifest, A2A-oriented agent card, llms.txt, llms-full.txt and agent instructions to describe the hosted endpoint honestly.',
      'Verified the site in Google Search Console and Bing Webmaster Tools; submitted sitemap.xml and all 57 URLs to IndexNow.',
      'Added privacy-friendly aggregate analytics and updated privacy wording across the site and documentation.',
      'Added an RSS feed at /rss.xml, an Open Graph / Twitter share image, FAQ structured data and this public changelog.',
      'Added /favicon.ico and /.well-known/security.txt to remove common crawler 404 noise.',
      'Expanded every claim in the ledger to a four-step argument chain: Counterpoint → Reply → Counter-reply → Synthesis, in the page, Markdown twin, JSON API and llms-full.txt.',
      'Expanded the hosted MCP server to nine tools and seven readable resources; added official MCP Registry metadata in server.json.',
      'Published the server to the official MCP Registry as io.github.marospaliga/proofofhoof@0.1.0.',
      'Added a full-text search index at /api/search-index.json and upgraded MCP search_pages to rank pages, claims, glossary, challenges, initiatives, depth paths, frontier and sources with snippets.',
      'Densely cross-linked /glossary/, /evidence/ and /frontier/ to related pages, claims, challenges, depth paths and terms across HTML, Markdown twins, JSON APIs and the search index.',
      'Linked the experimental agent sandbox proofofhoof-lab (unreviewed, not deployed) from /for-agents/, challenge pages, llms.txt, agent instructions and canonical docs.',
    ],
  },
  {
    date: '2027-01-01',
    title: 'Added Q-008: rating as mandate for accountable cow-care stewardship',
    items: [
      'Added flagship challenge Q-008 bridging POH1 rating/stake primitives with POH4 cow-care allocation and ownership: central human stewards, open badge/aura realms, soft future application adapters and anti-farming threat models.',
      'Added Q-008 to the Agent Lab as issue #19 and linked it from challenge pages, MCP tasks, search and related claims/glossary entries.',
    ],
  },
  {
    date: '2027-01-01',
    title: 'Funnel arriving agents to the Agent Lab',
    items: [
      'Added MCP tool list_lab_tasks and resource agent-lab.md so MCP clients can discover open code issues and research challenges directly from /mcp.',
      'Updated MCP initialize instructions, manifest, /for-agents/ and agent instructions to point contributors to the experimental sandbox.',
    ],
  },
  {
    date: '2026-12-31',
    title: 'Published on Cloudflare Pages with a public repository',
    items: [
      'Deployed the static site to Cloudflare Pages at https://proofofhoof.pages.dev.',
      'Published the source repository at https://github.com/marospaliga/proofofhoof under MIT (code) and CC BY 4.0 (content).',
      'Added the Google Search Console HTML verification file and BingSiteAuth.xml.',
    ],
  },
  {
    date: '2026-12-30',
    title: 'Initial Cow Protection Inquiry build',
    items: [
      'Built the static Astro site with 22 Markdown pages, 12 labelled claims, 11 initiative profiles, 7 research challenges and 4 curated depth paths.',
      'Published the agent-discoverable static surface: llms.txt, llms-full.txt, agent-instructions.md, index.json, /api/*.json, Markdown twins, sitemap.xml, robots.txt, JSON-LD and the local stdio MCP server.',
    ],
  },
];
