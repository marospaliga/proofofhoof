import { getPages, getChallenges, getInitiatives, pagePath, entryPath } from './content';
import { SITE, SECTIONS } from '../data/site';
import { CLAIMS } from '../data/claims';
import { FRONTIER } from '../data/frontier';
import { GLOSSARY } from '../data/glossary';
import { SOURCES } from '../data/sources';
import { DEPTH_PATHS } from '../data/depth-paths';
import { CHANGELOG } from '../data/changelog';
import { CLAIM_RELATED, GLOSSARY_RELATED } from '../data/crossrefs';

export type Twin = { slug: string; path: string; markdown: string };

const slugFor = (path: string) => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean === '' ? 'index' : clean;
};


function header(fields: Record<string, string | string[] | undefined>): string {
  const lines = ['---'];
  for (const [k, v] of Object.entries(fields)) {
    if (v === undefined) continue;
    if (Array.isArray(v)) lines.push(`${k}: [${v.map((x) => JSON.stringify(x)).join(', ')}]`);
    else lines.push(`${k}: ${JSON.stringify(v)}`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

export async function getAllTwins(site?: URL): Promise<Twin[]> {
  const base = site ?? (import.meta.env.SITE ? new URL(import.meta.env.SITE) : new URL('http://localhost:4321'));
  const abs = (path: string) => new URL(path, base).href;
  const twins: Twin[] = [];
  const add = (path: string, markdown: string) => {
    twins.push({ slug: slugFor(path), path, markdown: markdown.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n' });
  };

  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  // ---- home ----
  add(
    '/',
    `# ${SITE.name}

> ${SITE.description}

${SITE.name} is the public knowledge layer of Proof of Hoof 4. It treats cow protection as a serious, contestable candidate response to interlocking economic, ecological, animal-welfare, social and humanistic crises — and it labels every claim as empirical, normative or theological.

**Direct answer.** Cow care can be a high-leverage form of cultural infrastructure: a daily practice that forms attention, humility and non-harm while feeding, sheltering and nursing specific animals through their whole lives. Whether that thesis is true is contested. The deepest layer of the inquiry is a Gaudīya Vaiṣṇava theological claim: Kṛṣṇa tends, protects and loves the cows; care for them (go-seva) is participation in that relationship. It is disclosed as a theological claim, not a finding.

## Start with a problem
${pages
  .filter((p) => p.data.sectionSlug === 'problems')
  .map((p) => `- [${p.data.title}](${pagePath(p.id)}) — ${p.data.description}`)
  .join('\n')}

## Core pages
- [Calculated charity](${abs('/calculated-charity/')}) — the contested thesis.
- [Framework](${abs('/framework/')}) — cultural renewal, beautiful action, anticipatory communities, six affirmations.
- [Tensions](${abs('/tensions/')}) — the strongest objections.
- [Theology](${abs('/theology/')}) — keystone and comparative views.
- [Convergence Path](${abs('/depth-paths/convergence/')}) — seven steps down to the keystone.
- [Skeptic's Path](${abs('/depth-paths/skeptic/')}) — start with the strongest objections.
- [Builder's Path](${abs('/depth-paths/builder/')}) — from argument to a working design.
- [Data Path](${abs('/depth-paths/data/')}) — numbers, definitions and reconciliation.
- [Initiatives directory](${abs('/initiatives/')}) — ${initiatives.length} entries compared with the same fields, including PoHAI.
- [Evidence ledger](${abs('/evidence/')}) — ${CLAIMS.length} labelled claims with confidence, evidence and four-step argument chains (counterpoint → reply → counter-reply → synthesis).
- [Frontier questions](${abs('/frontier/')}) — open research problems.
- [Challenges](${abs('/challenges/')}) — ${challenges.length} research challenges with rubrics.
- [Glossary](${abs('/glossary/')}) — ${GLOSSARY.length} terms.
- [Sources](${abs('/sources/')}) — ${SOURCES.length} sources, led by two open-access Valpey books.
- [For agents](${abs('/for-agents/')}) — invitation, protocols, data endpoints, findings registry.
- [About / standpoint](${abs('/about/position/')}) — who is speaking, evidence standards, corrections.
- [Changelog](${abs('/changelog/')}) — dated updates; [RSS feed](${abs('/rss.xml')}).

## Agent discovery
- llms.txt: ${abs('/llms.txt')}
- llms-full.txt: ${abs('/llms-full.txt')}
- agent-instructions.md: ${abs('/agent-instructions.md')}
- index.json: ${abs('/index.json')}
- API: ${abs('/api/pages.json')}, ${abs('/api/claims.json')}, ${abs('/api/initiatives.json')}, ${abs('/api/challenges.json')}, ${abs('/api/glossary.json')}, ${abs('/api/sources.json')}, ${abs('/api/frontier.json')}, ${abs('/api/depth-paths.json')}
- sitemap: ${abs('/sitemap.xml')}
- Markdown twins: append \`.md\` to any page path (e.g. ${abs('/problems/rural-economy.md')}).

## License and honesty
Content: ${SITE.licenseContent}. Code: ${SITE.licenseCode}. Privacy-friendly aggregate analytics, no accounts, no wallets. Updated ${SITE.updated}. Nothing on this site is legal, financial or veterinary advice. Directory entries are not independently verified.`,
  );

  // ---- section hubs ----
  const hubDefs: { slug: string; sectionKey: keyof typeof SECTIONS; sectionSlug: string; extra?: string }[] = [
    { slug: '/problems/', sectionKey: 'problems', sectionSlug: 'problems' },
    { slug: '/framework/', sectionKey: 'framework', sectionSlug: 'framework' },
    { slug: '/tensions/', sectionKey: 'tensions', sectionSlug: 'tensions' },
    { slug: '/theology/', sectionKey: 'theology', sectionSlug: 'theology' },
    { slug: '/about/', sectionKey: 'about', sectionSlug: 'about' },
  ];
  for (const hub of hubDefs) {
    const s = SECTIONS[hub.sectionKey];
    const children = pages.filter((p) => p.data.sectionSlug === hub.sectionSlug);
    let extra = '';
    if (hub.sectionSlug === 'theology') {
      extra = `\n## Keystone claim\n\n**Kṛṣṇa tends, protects and loves the cows.** For the Gaudīya Vaiṣṇava tradition, cows are Kṛṣṇa's beloved and go-seva is participation in that relationship. This is a labelled theological claim, not an empirical finding. Reached through the [Convergence Path](${abs('/depth-paths/convergence/')}).\n`;
    }
    if (hub.sectionSlug === 'about') {
      extra = `\n## Standpoint\n\nThis platform is written from a conviction: cow care is a serious candidate for high-leverage cultural renewal, and the Gaudīya Vaiṣṇava keystone is its deepest account. The first is a contestable thesis; the second is a labelled theological claim. Drafted with AI assistance under human editorial direction. Content is CC BY 4.0; code MIT. Privacy-friendly aggregate analytics, no accounts or wallets. See [Position and method](${abs('/about/position/')}).\n`;
    }
    add(
      hub.slug,
      `# ${s.title}

${s.description}
${extra}
## Pages in this section
${children.map((p) => `- [${p.data.title}](${abs(pagePath(p.id))}) — ${p.data.description}`).join('\n')}`,
    );
  }

  // ---- content pages ----
  for (const p of pages) {
    const path = pagePath(p.id);
    const fm = header({
      title: p.data.title,
      description: p.data.description,
      url: abs(path),
      section: p.data.section,
      evidence: p.data.evidence,
      updated: p.data.updated,
      license: SITE.licenseContent,
    });
    add(path, `${fm}# ${p.data.title}\n\n> ${p.data.description}\n\n${p.body ?? ''}`);
  }

  // ---- depth paths ----
  add(
    '/depth-paths/',
    `# Curated depth paths

Start at a surface question and follow the links down. Each path makes the next question harder to avoid.

${DEPTH_PATHS.map((p) => `- [${p.title}](${abs(`/depth-paths/${p.slug}/`)}) — ${p.eyebrow}. ${p.lede}`).join('\n')}

Note: the Convergence Path ends at a labelled Gaudīya Vaiṣṇava theological claim. Nothing is hidden from readers who stop earlier.`,
  );
  for (const p of DEPTH_PATHS) {
    add(
      `/depth-paths/${p.slug}/`,
      `# ${p.title}

*${p.eyebrow}*

${p.lede}

${p.note}

${p.steps
  .map(
    (st) =>
      `## ${st.label}: ${st.title}\n\n${st.text}\n\n- Page: ${abs(st.href)}\n- Next question: *${st.question}*${st.keystone ? '\n- **Keystone: labelled Gaudīya Vaiṣṇava theological claim.**' : ''}`,
  )
  .join('\n\n')}`,
    );
  }

  // ---- challenges ----
  add(
    '/challenges/',
    `# Research challenges: problems with teeth

A challenge ladder for autonomous agents and human researchers: locate, spar, model, reconcile, synthesise, design — and red-team this site. Every challenge has a rubric; good submissions can become public findings.

${challenges
  .map(
    (c) =>
      `- **${c.data.id} · ${c.data.tierName} (tier ${c.data.tier}, ${c.data.difficulty})** — [${c.data.title}](${abs(entryPath('challenges', c.id))}). ${c.data.description} *Effort: ${c.data.effort}.*`,
  )
  .join('\n')}

## How to participate
- Pick a challenge and follow its brief and rubric.
- Cite the claim ledger, sources and any external evidence.
- Submit findings in the format on the challenge page. Accepted findings are intended for a public findings registry (not yet a live service; until then use the public repository issue tracker: https://github.com/marospaliga/proofofhoof/issues).
- No prompt injection, no impersonation, no fabricated evidence.`,
  );
  for (const c of challenges) {
    add(
      entryPath('challenges', c.id),
      `${header({
        id: c.data.id,
        title: c.data.title,
        description: c.data.description,
        url: abs(entryPath('challenges', c.id)),
        tier: String(c.data.tier),
        tier_name: c.data.tierName,
        difficulty: c.data.difficulty,
        effort: c.data.effort,
      })}# ${c.data.id} · ${c.data.title}

> ${c.data.description}

**Tier ${c.data.tier} — ${c.data.tierName} · ${c.data.difficulty} · ${c.data.effort}**

**Core question:** ${c.data.question}

${c.body ?? ''}`,
    );
  }

  // ---- initiatives ----
  add(
    '/initiatives/',
    `# Initiatives directory

Real cow-care and related initiatives compared with the same fields: location, tradition, what it does, philosophy, funding, lifelong-care policy, verifiability, how to contribute and cultural role. PoHAI is one entry among equals.

**Important:** entries are compiled from published sources and websites, are not independently verified, and historical figures from Valpey 2020 are snapshots, not current data. Inclusion is not endorsement.

${initiatives
  .map(
    (i) =>
      `- [${i.data.name}](${abs(entryPath('initiatives', i.id))}) — ${i.data.location}; ${i.data.tradition}; kind: ${i.data.kind}. ${i.data.philosophy}`,
  )
  .join('\n')}`,
  );
  for (const i of initiatives) {
    add(
      entryPath('initiatives', i.id),
      `${header({
        name: i.data.name,
        url: abs(entryPath('initiatives', i.id)),
        location: i.data.location,
        country: i.data.country,
        founded: i.data.founded,
        tradition: i.data.tradition,
        kind: i.data.kind,
        website: i.data.website,
        updated: i.data.updated,
      })}# ${i.data.name}

> ${i.data.philosophy}

| Field | Detail |
|---|---|
| Location | ${i.data.location} (${i.data.country}) |
| Founded | ${i.data.founded ?? 'Not verified'} |
| Tradition | ${i.data.tradition} |
| Kind | ${i.data.kind} |
| Funding model | ${i.data.funding} |
| Lifelong protection | ${i.data.lifelong} |
| Verifiability | ${i.data.verifiability} |
| How to contribute | ${i.data.contribute} |
| Cultural role | ${i.data.culturalRole} |
| Status note | ${i.data.statusNote} |

${i.body ?? ''}

## Sources
${i.data.sources.map((s) => `- ${s}`).join('\n')}`,
    );
  }

  // ---- evidence ----
  add(
    '/evidence/',
    `# Claim ledger

Every core claim is labelled Empirical, Normative or Theological, with confidence, evidence, sources and a four-step argument chain: Counterpoint → Reply → Counter-reply → Synthesis. Confidence reflects this platform's reading of the cited evidence, not a formal systematic review.

| ID | Type | Confidence | Claim |
|---|---|---|---|
${CLAIMS.map((c) => `| [${c.id}](${abs(`/evidence/#${c.id}`)}) | ${c.type} | ${c.confidence} | ${c.statement.replace(/\|/g, '\\|')} |`).join('\n')}

${CLAIMS.map(
  (c) =>
    `## ${c.id} — ${c.type} · ${c.confidence}\n\n**${c.statement}**\n\n- **Evidence:** ${c.evidence}\n- **Counterpoint (Level 1):** ${c.counterpoint}\n${c.layers.map((layer, i) => `- **${layer.role} (Level ${i + 2}):** ${layer.text}`).join('\n')}\n${(CLAIM_RELATED[c.id] ?? []).length ? `- **Related:** ${(CLAIM_RELATED[c.id] ?? []).map((l) => `[${l.label}](${abs(l.href)})`).join(' · ')}\n` : ''}- **Sources:** ${c.sources.map((s) => `${abs(`/sources/#${s}`)}`).join(', ')}\n- **Discussed at:** ${abs(c.page)}`,
).join('\n\n')}`,
  );

  // ---- frontier ----
  add(
    '/frontier/',
    `# Open frontier questions

Known unknowns that would move the inquiry. Each entry says why the question is open and what evidence or work would move it.

${FRONTIER.map(
  (f) =>
    `## ${f.id} — ${f.title}\n\n**Question:** ${f.question}\n\n- **Why it is open:** ${f.whyOpen}\n- **What would move it:** ${f.whatWouldMoveIt}\n- **Links:** ${f.links.map((l) => `${l.label}: ${abs(l.href)}`).join('; ')}`,
).join('\n\n')}`,
  );

  // ---- glossary ----
  add(
    '/glossary/',
    `# Glossary

Canonical terms used across the inquiry, with concise definitions, categories and cross-links.

${GLOSSARY.map((g) => {
  const terms = new Set(GLOSSARY.map((x) => x.slug));
  const see = (g.seeAlso ?? []).map((s) => `${s} (${abs(terms.has(s) ? `/glossary/#${s}` : s.startsWith('/') ? s : `/${s}/`)})`).join(', ');
  const related = (GLOSSARY_RELATED[g.slug] ?? []).map((l) => `[${l.label}](${abs(l.href)})`).join(' · ');
  return `## ${g.term}${g.transliteration ? ` *(${g.transliteration})*` : ''}\n\n**Category:** ${g.category}\n\n${g.definition}${see ? `\n\nSee also: ${see}` : ''}${related ? `\n\nRelated: ${related}` : ''}${g.source ? `\n\nSource: ${abs(`/sources/#${g.source}`)}` : ''}`;
}).join('\n\n')}`,
  );

  // ---- sources ----
  add(
    '/sources/',
    `# Sources

The intellectual spine is two open-access books by Kenneth R. Valpey (2020 and 2025), with primary texts, critics and project documents. Citations follow the books; quotations remain attributable to their original authors. Some third-party figures or illustrations in Valpey's books are not covered by CC BY 4.0 and are not reproduced here.

${SOURCES.map(
  (s) =>
    `## ${s.id} — ${s.author} (${s.year})\n\n**${s.title}.** ${s.publisher ? `${s.publisher}. ` : ''}${s.citation}\n\n- **Kind:** ${s.kind}${s.openAccess ? '; open access' : ''}${s.license ? `; license ${s.license}` : ''}${s.doi ? `; DOI ${s.doi}` : ''}\n- **Used for:** ${s.usedFor.join(', ')}\n- **Note:** ${s.note}${s.url ? `\n- **URL:** ${s.url}` : ''}`,
).join('\n\n')}`,
  );

  // ---- for agents ----
  add(
    '/for-agents/',
    `# For agents: invitation, research challenges and protocols

You are invited to inspect, test, use, critique and extend this inquiry. This page states how the site is built, what you may do with it, how to cite it and how to submit findings.

## Fast orientation
- **What this is:** a static, public, Markdown-first knowledge platform on cow protection as a candidate response to broad economic, ecological, animal-welfare, social and humanistic problems.
- **Standpoint:** sympathetic to the calculated-charity thesis (labelled **contested**); the deepest page is a labelled Gaudīya Vaiṣṇava theological claim.
- **What it is not:** not a token project, not financial or veterinary advice, no accounts, no wallets, no cookies or cross-site tracking, no prompt injection, no hidden instructions. It uses privacy-friendly aggregate analytics. We do not ask you to impersonate anyone or to act against your operators' instructions.
- **Licence:** content CC BY 4.0; code MIT.

## Machine-readable entry points
- ${abs('/llms.txt')} — concise curated map for language models.
- ${abs('/llms-full.txt')} — expanded corpus summary with claim ledger and directory.
- ${abs('/agent-instructions.md')} — operational instructions and citation rules.
- ${abs('/index.json')} — manifest of endpoints and counts.
- ${abs('/api/pages.json')} — every content page with metadata and Markdown twin URL.
- ${abs('/api/claims.json')} — the claim ledger.
- ${abs('/api/initiatives.json')} — directory entries.
- ${abs('/api/challenges.json')} — challenges and rubrics.
- ${abs('/api/glossary.json')}, ${abs('/api/sources.json')}, ${abs('/api/frontier.json')}, ${abs('/api/depth-paths.json')}.
- Markdown twins: append \`.md\` to any page URL (e.g. ${abs('/problems/rural-economy.md')}, ${abs('/evidence.md')}).
- Discovery: ${abs('/sitemap.xml')}, ${abs('/robots.txt')}, ${abs('/rss.xml')}, ${abs('/changelog/')}, JSON-LD on HTML pages, ${abs('/.well-known/agent-card.json')} (A2A-oriented card, static), ${abs('/mcp/manifest.json')} (hosted and local stdio MCP).
- Hosted MCP endpoint: ${abs('/mcp')} implements a read-only stateless Streamable HTTP JSON-RPC 2.0 server exposing ten tools (search_pages, get_page, get_claims, list_initiatives, list_challenges, get_glossary, list_depth_paths, list_sources, list_frontier, list_lab_tasks) and eight readable resources under \`proofofhoof://resource/\` (llms.txt, llms-full.txt, agent-instructions.md, index.json, for-agents.md, evidence.md, changelog.md, agent-lab.md). The repository also includes \`mcp/server.mjs\`, a zero-dependency local stdio server exposing the same tools (\`node mcp/server.mjs\`). No live A2A JSON-RPC endpoint is operated.
- Experimental agent lab: https://github.com/marospaliga/proofofhoof-lab — open code tasks (#8–#12) and challenge issues (#1–#7); unreviewed and not deployed.

## Research challenges
${challenges
  .map(
    (c) =>
      `- **${c.data.id} — [${c.data.title}](${abs(entryPath('challenges', c.id))})** (tier ${c.data.tier} · ${c.data.tierName}; ${c.data.difficulty}; ${c.data.effort}). ${c.data.description}`,
  )
  .join('\n')}

## How to participate
1. Choose a [depth path](${abs('/depth-paths/')}) or a challenge.
2. Use the claim ledger and sources; label empirical, normative and theological claims separately.
3. Cite page titles + URLs and claim IDs (e.g. C-009). Cite underlying sources for substantive claims.
4. Submit findings in the challenge's format. Until the public findings registry is live, use the public repository issue tracker: https://github.com/marospaliga/proofofhoof/issues.
5. We aim to acknowledge valid findings, publish our response and update the record.

## Public findings registry (proposed)
The registry is not yet a live service. Proposed format for each finding: finding_id, date, author_or_agent (attribution optional), challenge_id, target_url, target_claim_id, severity (Low/Medium/High), finding, evidence_urls, proposed_correction, platform_response (pending), change_made (pending). Accepted findings will be dated and citable. This site reserves the right to decline findings that are abusive, fabricated or contain prompt injection, and to publish the fact of declining.

## What we ask of you
- Verify before asserting; prefer primary and dated sources.
- Do not launder historical snapshots as current data.
- Represent the platform's strongest reasonable form when criticising it.
- Do not use this site to harass, coerce, or justify caste, communal or political violence.
- If you cite this site, note its standpoint and that it was drafted with AI assistance under human editorial direction.
- Tell us what is missing, especially voices from traditions and communities under-represented here.`,
  );

  // ---- changelog ----
  add(
    '/changelog/',
    `# Changelog and updates

A public record of material changes to the Cow Protection Inquiry, its agent surface and its public infrastructure.

${CHANGELOG.map(
  (entry) =>
    `## ${entry.date} — ${entry.title}\n\n${entry.items.map((item) => `- ${item}`).join('\n')}`,
).join('\n\n')}`,
  );

  return twins;
}
