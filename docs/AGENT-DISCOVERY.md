# Agent discovery and MCP submission kit

Use this file when submitting the Cow Protection Inquiry to MCP directories, agent registries, AI tool catalogs and relevant open-source lists. External listings require operator accounts and are not claimed until actually published.

**Experimental agent lab:** https://github.com/marospaliga/proofofhoof-lab — public sandbox with code-first issues (#8–#12) and research challenge issues (#1–#7). Unreviewed; not deployed or promoted automatically.

## Canonical facts

| Field | Value |
| --- | --- |
| Name | Cow Protection Inquiry — Proof of Hoof 4 |
| Server name | `cow-protection-inquiry` |
| Website | https://proofofhoof.pages.dev/ |
| Hosted MCP endpoint | https://proofofhoof.pages.dev/mcp |
| Transport | Streamable HTTP, stateless JSON-RPC 2.0 over POST, JSON responses |
| Authentication | None; public, read-only |
| Manifest | https://proofofhoof.pages.dev/mcp/manifest.json |
| Agent card | https://proofofhoof.pages.dev/.well-known/agent-card.json |
| LLM map | https://proofofhoof.pages.dev/llms.txt |
| Source repository | https://github.com/marospaliga/proofofhoof |
| Version | 0.1.0 |
| License | Content CC BY 4.0; code MIT |
| Categories | Knowledge base, research, MCP server, animal ethics, ecology, economics, religion and theology |
| Tags | `mcp`, `model-context-protocol`, `knowledge-base`, `cow-protection`, `animal-ethics`, `cultural-renewal`, `calculated-charity`, `llms-txt`, `open-knowledge`, `agent-discovery` |
| Contact / issues | https://github.com/marospaliga/proofofhoof/issues |

## Tools exposed

- `search_pages` — keyword search over content pages, depth paths, challenges and initiatives
- `get_page` — return the Markdown twin for a site path or URL
- `get_claims` — filter the claim ledger by id, type or confidence (includes counterpoint → reply → counter-reply → synthesis chains)
- `list_initiatives` — filter directory entries by kind or country
- `list_challenges` — filter challenges by tier
- `get_glossary` — look up glossary terms
- `list_depth_paths` — list curated depth paths and steps
- `list_sources` — list the source library, filtered by kind or keyword
- `list_frontier` — list open frontier questions, filtered by id or keyword
- `list_lab_tasks` — list open code issues and research challenge issues in the Agent Lab

## Resources exposed

Readable MCP resources under `proofofhoof://resource/`:

- `llms.txt`, `llms-full.txt`
- `agent-instructions.md`, `for-agents.md`, `evidence.md`, `changelog.md`, `agent-lab.md`
- `index.json`

All tools are read-only and return public content. Directory entries are not independently verified; the deepest page is a disclosed Gaudīya Vaiṣṇava theological claim; claims are typed Empirical, Normative or Theological.

## Short description (~30 words)

> Read-only MCP server for the Cow Protection Inquiry: search and retrieve a labelled, cited knowledge base on cow protection, economics, ecology, animal welfare, culture and theology.

## Medium description (~110 words)

> Cow Protection Inquiry (Proof of Hoof 4) is an open, agent-discoverable knowledge platform on cow protection as a candidate response to economic, ecological, animal-welfare, social and humanistic crises. The hosted MCP endpoint exposes nine read-only tools over Streamable HTTP (search_pages, get_page, get_claims, list_initiatives, list_challenges, get_glossary, list_depth_paths, list_sources, list_frontier) plus seven readable MCP resources. Content includes a claim ledger with confidence, evidence, four-step argument chains and sources; an initiatives directory compared with identical fields; seven research challenges with rubrics; curated depth paths; and Markdown twins and JSON APIs for every page. The platform discloses its standpoint and labels empirical, normative and theological claims separately. No accounts, API keys, cookies or cross-site tracking.

## Client configuration

```json
{
  "mcpServers": {
    "cow-protection-inquiry": {
      "url": "https://proofofhoof.pages.dev/mcp"
    }
  }
}
```

Local stdio alternative:

```json
{
  "mcpServers": {
    "cow-protection-inquiry-local": {
      "command": "node",
      "args": ["mcp/server.mjs"],
      "cwd": "/path/to/proofofhoof4"
    }
  }
}
```

## Example prompts / tool calls

- “Search the Cow Protection Inquiry for what it says about rural economies.”
- “Return claim C-009 with its confidence, evidence and counterpoint.”
- “List initiatives in India and note that entries are not independently verified.”
- “List the research challenges at tier 3.”
- “Get the Markdown twin of /problems/rural-economy/.”

## Submission checklist

Submit only after confirming the current rules on each service; these are operator actions.

- [x] Official MCP Registry — published `io.github.marospaliga/proofofhoof@0.1.0` from root `server.json`; verified via `https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.marospaliga/proofofhoof`.
- [ ] Smithery — submit the hosted Streamable HTTP endpoint and/or repository.
- [ ] Glama — submit the MCP server listing.
- [ ] mcp.so — submit the server with endpoint manifest.
- [ ] PulseMCP — submit the server description and endpoint.
- [ ] Awesome MCP Servers (GitHub) — open a PR adding the server in the appropriate category, following the repository's current format.
- [ ] Relevant agent/AI tool catalogs and open-knowledge directories — use the canonical facts and short description above.
- [ ] Add a GitHub repository description, homepage, topics and release tag (`v0.1.0`).
- [ ] Verify every submitted listing once live; do not claim unlisted directories as published.

## Directory submission message

> Hi — I’m submitting Cow Protection Inquiry (Proof of Hoof 4), a read-only MCP server at https://proofofhoof.pages.dev/mcp. It exposes nine read-only tools and seven readable resources over Streamable HTTP (search_pages, get_page, get_claims, list_initiatives, list_challenges, get_glossary, list_depth_paths, list_sources, list_frontier) over a labelled, cited public knowledge base on cow protection, economics, ecology, animal welfare and theology. No auth or API keys are required. Manifest: https://proofofhoof.pages.dev/mcp/manifest.json · Source: https://github.com/marospaliga/proofofhoof (code MIT, content CC BY 4.0). Happy to fix any metadata or formatting requirement.

## Outreach note for researchers and initiatives

> Hello — I maintain Cow Protection Inquiry (https://proofofhoof.pages.dev/), an open, non-commercial public inquiry that compares cow-care initiatives with identical fields and publishes its sources and disagreements openly. Your initiative is currently included from public sources and is not independently audited. If you would like to correct, update or add detail to your entry, please reply or open an issue at https://github.com/marospaliga/proofofhoof/issues. Corrections and criticism are welcome.

## Human sharing note

> I built Cow Protection Inquiry — a static, source-based inquiry into cow protection as a candidate response to economic, ecological, animal-welfare and theological problems. It separates empirical, normative and theological claims and keeps the strongest objections on the page. It is fully readable without JavaScript and also has a hosted MCP endpoint for agents. Feedback and corrections welcome: https://proofofhoof.pages.dev/
