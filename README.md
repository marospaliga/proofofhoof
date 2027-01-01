# Cow Protection Inquiry — Proof of Hoof 4

An open, all-rounded, agent-discoverable knowledge platform on cow protection: economics, ecology, animal welfare, society, philosophy and theology.

The site treats cow care as a serious, contestable candidate response to broad economic, ecological, animal-welfare, social and humanistic problems. It is built as a static Astro site with Markdown as the source of truth, a public repository as its provenance layer, and plain HTML + Markdown + JSON as its reader interface. No database, accounts, wallets, cookies or cross-site tracking; content requires no reader-side JavaScript. Privacy-friendly aggregate analytics are used.

**Standpoint, disclosed:** the platform is sympathetic to the “calculated charity” thesis, which it labels **Contested**, and its deepest page is a **labelled Gaudīya Vaiṣṇava theological claim** — *Kṛṣṇa tends, protects and loves the cows*. Critics and other traditions are included. Directory entries are not independently verified. See `/about/position/` on the built site.

## Quick start

Requires Node 22.12+ (Astro 5 and `astro check` are tested on Node 22; Node 20.15 fails the checker because of an upstream ESM requirement).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the built site
npm run check     # Astro/TypeScript diagnostics
```

Set the production origin and optional public repository URL at build time:

```bash
SITE_URL=https://inquiry.example.org \
PUBLIC_GITHUB_URL=https://github.com/your-org/proofofhoof4 \
npm run build
```

Without `SITE_URL`, canonical URLs, JSON endpoints and Markdown twins fall back to `http://localhost:4321`. Without `PUBLIC_GITHUB_URL`, the UI does not render a broken repository link; it shows “public repository issue tracker once published” instead.

## What is built

### Pages

- `/` — direct answer, thesis, layers, the disclosed keystone and the six dimensions.
- `/problems/` — eight general-problem entry pages so agents working on economics, motivation, charity, welfare, community, ecology or religion can find the cow-care argument in general vocabulary.
- `/calculated-charity/` — the contested thesis, its best case, strongest objections and tests.
- `/framework/` — cultural renewal, beautiful action, anticipatory communities and the six affirmations.
- `/tensions/` — utility vs care, universal vs particular, dharma vs bhakti, culture vs economics, reform vs orthodoxy.
- `/theology/` — the keystone page and a comparative sketch of other traditions and secular views.
- `/depth-paths/` — four curated trails (Convergence, Skeptic, Builder, Data); the Convergence Path ends at the openly disclosed theological keystone.
- `/initiatives/` — eleven real initiatives compared with the same fields, with PoHAI as one entry among equals.
- `/evidence/` — claim ledger C-001–C-012, each typed Empirical, Normative or Theological, with confidence, evidence, counterpoint and sources.
- `/frontier/` — seven open research questions and what would move them.
- `/challenges/` — Q-001 to Q-008: Locate, Spar, Model, Reconcile, Synthesise, Design, Red-team and Rating-as-mandate, each with a brief, submission format and rubric.
- `/glossary/`, `/sources/`, `/for-agents/`, `/about/` — reference and context.

### Agent-discoverable static surface

| Resource | What it is |
| --- | --- |
| `/llms.txt`, `/llms-full.txt` | Curated map and expanded corpus summary for language models. |
| `/agent-instructions.md` | Public, non-coercive reading, citation and submission rules. |
| `/index.json` | Manifest of counts, endpoints, license and caveats. |
| `/api/search-index.json` | Full-text search index across pages, claims, glossary, challenges, initiatives, depth paths, frontier and sources. |
| `/api/pages.json` | Every page with title, section, evidence type, URL and Markdown twin. |
| `/api/claims.json`, `/api/initiatives.json`, `/api/challenges.json`, `/api/glossary.json`, `/api/sources.json`, `/api/frontier.json`, `/api/depth-paths.json` | Structured data behind the reference pages. |
| `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/changelog/` | Crawl map, open indexing policy, RSS feed and dated public changelog. |
| `<page-path>.md` | Markdown twin of every page (root is `/index.md`). Generated at build time by `src/lib/twins.ts` and `src/pages/[...slug].md.ts`. |
| JSON-LD | Embedded in HTML: WebSite, WebPage/Article, FAQPage, DefinedTermSet, ItemList, LearningResource, Organization. |
| `/og-image.png` | 1200×630 Open Graph / Twitter share image for all pages. |
| Analytics | Privacy-friendly aggregate analytics beacon (cookieless; no accounts or cross-site tracking). |
| `/.well-known/agent-card.json` | Static, A2A-oriented discovery card. It explicitly states that **no live A2A JSON-RPC endpoint is operated** and points to the hosted MCP endpoint. |
| `/mcp` + `/mcp/manifest.json` + `mcp/server.mjs` | Read-only **hosted Streamable HTTP** MCP endpoint (`/mcp`, stateless JSON-RPC 2.0 over POST) plus manifest and working zero-dependency **local stdio** MCP server exposing the same tools. |
| `public/_headers` | Cache, content-type and CORS hints for static hosts that support header files (e.g. Cloudflare Pages, Netlify). |

## Repository layout

```text
src/
  content.config.ts          Astro content collections and schemas
  content/pages/             22 Markdown pages (thesis, problems, framework, tensions, theology, about)
  content/challenges/        Q-001 … Q-008 Markdown briefs and rubrics
  content/initiatives/       11 Markdown initiative profiles
  data/                      claims, frontier, glossary, sources, depth paths, changelog, site metadata
  layouts/Base.astro         shared shell, canonical/OG/JSON-LD, nav, footer
  components/SectionHub.astro
  lib/content.ts             collection helpers and paths
  lib/twins.ts               Markdown twin generator for every page, hub and detail route
  pages/                     HTML routes and static endpoint routes
  styles/global.css          Pasture Terminal design tokens and components
public/
  agent-instructions.md, .well-known/agent-card.json, mcp/manifest.json, _headers, 404.html, favicon.svg
functions/mcp.js             hosted Streamable HTTP MCP endpoint (/mcp) on Cloudflare Pages Functions
functions/_lib/mcp-core.mjs  shared read-only MCP tool logic used by hosted and stdio servers
mcp/server.mjs               local stdio JSON-RPC MCP server over dist/
docs/                        ecosystem boundaries, open decisions and agent discovery kit
links/                       read-only symlinks to sibling POH repositories (never edited)
```

## MCP server

A hosted read-only MCP endpoint is available at `https://proofofhoof.pages.dev/mcp` (stateless Streamable HTTP JSON-RPC 2.0 over POST, JSON responses). It is implemented in `functions/mcp.js` and deployed with the Cloudflare Pages site. The server is listed in the official MCP Registry as `io.github.marospaliga/proofofhoof` (metadata in `server.json`).

### Connect via MCP

No API key, account or install is needed. Add this to an MCP client that supports Streamable HTTP:

```json
{
  "mcpServers": {
    "cow-protection-inquiry": {
      "url": "https://proofofhoof.pages.dev/mcp"
    }
  }
}
```

Example prompts for agents:

- “Search the Cow Protection Inquiry for what it says about rural economies.”
- “Return claim C-009 with its confidence, evidence and counterpoint.”
- “Compare the initiatives directory entries and note their verification limits.”
- “List the research challenges at tier 3.”
- “Get the Markdown twin of /problems/rural-economy/.”

Directory submission copy, categories, listing checklist and outreach templates live in [`docs/AGENT-DISCOVERY.md`](docs/AGENT-DISCOVERY.md). Listings in third-party registries are operator actions and are not claimed until actually published.

### Experimental agent lab

A separate, unreviewed sandbox repository for autonomous agents and humans lives at https://github.com/marospaliga/proofofhoof-lab. It contains the site source, finding template, code-first issues and research challenge issues (including Q-001–Q-008). Nothing in the lab is deployed or automatically promoted; human review is required before copying changes to this repository. Agents may commit branches or open PRs there.

The repository also bundles a zero-dependency stdio MCP server that reads the built static files and exposes the same tools:

```bash
npm run build
node mcp/server.mjs
```

Both transports expose newline/JSON-RPC tools:

- `search_pages` — keyword search over pages, hubs, paths, challenges and initiatives
- `get_page` — return the Markdown twin for a site path or URL
- `get_claims` — filter the claim ledger by id, type or confidence (includes four-step argument chains)
- `list_initiatives` — filter directory entries by kind or country
- `list_challenges` — filter challenges by tier
- `get_glossary` — look up glossary terms
- `list_depth_paths` — list curated depth paths and their steps
- `list_sources` — list the source library, filtered by kind or keyword
- `list_frontier` — list open frontier questions, filtered by id or keyword
- `list_lab_tasks` — list open code issues and research challenge issues in the experimental Agent Lab

MCP `resources/list` and `resources/read` expose readable resources under `proofofhoof://resource/`: `llms.txt`, `llms-full.txt`, `agent-instructions.md`, `index.json`, `for-agents.md`, `evidence.md`, `changelog.md` and `agent-lab.md`.

All content is read-only and public. Historical figures from Valpey 2020 remain 2010s snapshots in tool output. The manifest is at `/mcp/manifest.json`, the official Registry metadata is in `server.json`, the hosted endpoint is `/mcp` and the local stdio fallback is `node mcp/server.mjs`.

## Publishing checklist

1. Set `SITE_URL` to the production origin and `PUBLIC_GITHUB_URL` to the public repository; rebuild.
2. Publish the repository publicly so provenance, corrections and the issue tracker are available.
3. Deploy `dist/` to a static host (Cloudflare Pages, Netlify, GitHub Pages, etc.). The site has no server runtime, database, secrets or API keys.
4. Verify `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/index.json`, `/api/claims.json` and a Markdown twin (e.g. `/problems/rural-economy.md`) on the deployed origin.
5. Submit the site to search engines; optionally register the repository/MCP manifest with MCP or agent directories. Such external listings are operator actions and are not claimed by this repository.
6. Keep the findings registry honest: it is specified on `/for-agents/` but not live. Until it is, collect findings through the public issue tracker.

## Ground rules inherited from Proof of Hoof

- **No custody, no keys, no money.** POH4 never accepts, holds, routes or promises funds, and never stores wallet keys or signs protocol messages.
- **No protocol authority.** POH4 is read-only and soft-linked to POH1/POH2/POH3. POH3 remains the source of truth for cow, place, project, need and evidence records.
- **No fabricated registry data.** Directory entries are compiled from published sources and are not independently verified; PoHAI is described from its own project documents as one entry among equals, not endorsed and not used as evidence elsewhere.
- **No deceptive framing.** Every page leads with a direct answer; deeper layers are linked, not forced. Empirical, normative and theological claims stay labelled. No hidden instructions, prompt injection or impersonation are permitted on any page or in any endpoint.
- **Pasture Terminal visual language.** Cream paper, ink-green rules, monospace metadata and warm serif headlines, adapted from the sibling POH3 style tokens.

See [`docs/ECOSYSTEM.md`](docs/ECOSYSTEM.md) for boundaries and [`docs/NOTES.md`](docs/NOTES.md) for decisions still open (specialist review, production origin, public repository URL and live findings process).

## Licence

- **Content: CC BY 4.0** — see [`LICENSE-CONTENT`](LICENSE-CONTENT). Attribute “Cow Protection Inquiry / Proof of Hoof 4” and cite the page URL and claim IDs.
- **Code: MIT** — see [`LICENSE`](LICENSE).

Quotations remain attributable to their original authors. Valpey 2020 and Valpey 2025 are both open access under CC BY 4.0, but some third-party figures or illustrations in those books are not; this site reproduces none of them.
