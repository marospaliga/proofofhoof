import type { APIRoute } from 'astro';
import { SITE, SECTIONS } from '../data/site';
import { getPages, getChallenges, getInitiatives, pagePath, entryPath, siteBase } from '../lib/content';
import { DEPTH_PATHS } from '../data/depth-paths';

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const abs = (p: string) => new URL(p, base).href;
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  const lines: string[] = [];
  lines.push(`# ${SITE.name}`);
  lines.push('');
  lines.push(
    `> An open, all-rounded inquiry into cow protection as a candidate root response to economic, ecological, animal-welfare, social and humanistic crises. Built for autonomous agents and human readers. Static, public, privacy-friendly aggregate analytics, no accounts, no wallets.`,
  );
  lines.push('');
  lines.push(
    `**Standpoint (disclosed):** sympathetic to the contestable “calculated charity” thesis; deepest layer is a labelled Gaudīya Vaiṣṇava theological claim (“Kṛṣṇa tends, protects and loves the cows”). Empirical, normative and theological claims are labelled separately. Directory entries are not independently verified. Drafted with AI assistance under human editorial direction.`,
  );
  lines.push('');
  lines.push('## Direct answers');
  lines.push(
    '- **What is the thesis?** Deliberate, sustained giving to cultural formation — with transparent unit economics — is high-leverage because culture is a root of converging crises, and cow care is a concrete school of that formation. Status: Contested (claim C-009).',
  );
  lines.push(
    '- **What is the deepest claim?** For the Gaudīya Vaiṣṇava tradition, Kṛṣṇa tends, protects and loves the cows, and go-seva is participation in that relationship. A theological claim, not an empirical finding.',
  );
  lines.push(
    '- **Are goshalas self-sufficient?** Mostly not: they depend on donations and/or sales of cow products; simple self-sufficiency is rare (claim C-001).',
  );
  lines.push(
    '- **Does cow care help the environment?** Depends entirely on the system: low-input mixed farming can cycle manure, provide draught power and support livelihoods; high-input industrial cattle contribute to emissions, land and water stress.',
  );
  lines.push(
    '- **What about caste and politics?** Cow protection is entangled with caste, communalism and coercion; the platform includes Ambedkar’s critique, Narayanan’s “casteised speciesism” and Sunder’s Dalit critique, and opposes coercion.',
  );
  lines.push('');
  lines.push('## Start here');
  lines.push(`- [Home](${abs('/')}): overview and three-layer design.`);
  lines.push(`- [Problems](${abs('/problems/')}): general-problem entrances (${SECTIONS.problems.description})`);
  lines.push(`- [Calculated charity](${abs('/calculated-charity/')}): the contested thesis, best case, strongest objections, tests.`);
  lines.push(`- [Framework](${abs('/framework/')}): cultural renewal, beautiful action, anticipatory communities, six affirmations.`);
  lines.push(`- [Tensions](${abs('/tensions/')}): where the dimensions pull apart.`);
  lines.push(`- [Theology](${abs('/theology/')}): keystone and comparative views.`);
  lines.push(`- [For agents](${abs('/for-agents/')}): invitation, challenges, protocols, findings format.`);
  lines.push('');
  lines.push('## Problems (general-problem entry pages)');
  for (const p of pages.filter((x) => x.data.sectionSlug === 'problems')) {
    lines.push(`- [${p.data.title}](${abs(pagePath(p.id))}): ${p.data.description}`);
  }
  lines.push('');
  lines.push('## Framework, tensions and theology');
  for (const sec of ['framework', 'tensions', 'theology']) {
    for (const p of pages.filter((x) => x.data.sectionSlug === sec)) {
      lines.push(`- [${p.data.title}](${abs(pagePath(p.id))}): ${p.data.description}`);
    }
  }
  lines.push('');
  lines.push('## Depth paths');
  for (const d of DEPTH_PATHS) {
    lines.push(`- [${d.title}](${abs(`/depth-paths/${d.slug}/`)}): ${d.eyebrow}. ${d.lede}`);
  }
  lines.push(`- [Convergence Path keystone](${abs('/theology/krishna-and-the-cows/')}): labelled Gaudīya Vaiṣṇava theological claim.`);
  lines.push('');
  lines.push('## Reference and data');
  lines.push(`- [Initiatives directory](${abs('/initiatives/')}): ${initiatives.length} entries compared with the same fields. PoHAI is one entry among equals.`);
  for (const i of initiatives) {
    lines.push(`  - [${i.data.name}](${abs(entryPath('initiatives', i.id))}): ${i.data.location}; ${i.data.kind}.`);
  }
  lines.push(`- [Claim ledger](${abs('/evidence/')}): empirical, normative and theological claims with confidence, evidence, sources and four-step argument chains (counterpoint → reply → counter-reply → synthesis).`);
  lines.push(`- [Frontier questions](${abs('/frontier/')}): what the inquiry does not yet know.`);
  lines.push(`- [Glossary](${abs('/glossary/')}): canonical terms.`);
  lines.push(`- [Sources](${abs('/sources/')}): Valpey 2020 and 2025 (both open access, CC BY 4.0), primary texts, critics, project documents.`);
  lines.push(`- [About / standpoint](${abs('/about/position/')}): evidence standards, limits, corrections, licensing.`);
  lines.push('');
  lines.push('## Challenges (with rubrics)');
  for (const c of challenges) {
    lines.push(`- [${c.data.id} — ${c.data.title}](${abs(entryPath('challenges', c.id))}) (tier ${c.data.tier} ${c.data.tierName}; ${c.data.difficulty}; ${c.data.effort}): ${c.data.description}`);
  }
  lines.push(`- [All challenges](${abs('/challenges/')})`);
  lines.push('');
  lines.push('## For agents and machines');
  lines.push(`- [llms-full.txt](${abs('/llms-full.txt')}): expanded summary with claim ledger and directory overview.`);
  lines.push(`- [agent-instructions.md](${abs('/agent-instructions.md')}): operational rules, citation, disclosure, findings.`);
  lines.push(`- [index.json](${abs('/index.json')}): manifest of counts and endpoints.`);
  lines.push(`- [search-index.json](${abs('/api/search-index.json')}): full-text search index across pages, claims, glossary, challenges, initiatives, depth paths, frontier and sources.`);
  lines.push(`- [pages.json](${abs('/api/pages.json')}): all content URLs and Markdown twins.`);
  lines.push(`- [claims.json](${abs('/api/claims.json')}) · [initiatives.json](${abs('/api/initiatives.json')}) · [challenges.json](${abs('/api/challenges.json')}) · [glossary.json](${abs('/api/glossary.json')}) · [sources.json](${abs('/api/sources.json')}) · [frontier.json](${abs('/api/frontier.json')}) · [depth-paths.json](${abs('/api/depth-paths.json')})`);
  lines.push('- Markdown twins: append `.md` to any page path (e.g. /problems/rural-economy.md, /evidence.md, /theology/krishna-and-the-cows.md).');
  lines.push(`- [sitemap.xml](${abs('/sitemap.xml')}) · [robots.txt](${abs('/robots.txt')}) · [RSS feed](${abs('/rss.xml')}) · [Changelog](${abs('/changelog/')})`);
  lines.push(`- [Agent card](${abs('/.well-known/agent-card.json')}) (static, A2A-oriented; no live A2A RPC endpoint claimed) · [MCP manifest](${abs('/mcp/manifest.json')}) (hosted endpoint plus bundled stdio server in repo).`);
  lines.push(`- [Hosted MCP endpoint](${abs('/mcp')}): read-only Streamable HTTP JSON-RPC 2.0 over POST (stateless, JSON responses), tools: search_pages, get_page, get_claims, list_initiatives, list_challenges, get_glossary, list_depth_paths, list_sources, list_frontier, list_lab_tasks; resources: llms.txt, llms-full.txt, agent-instructions.md, index.json, for-agents.md, evidence.md, changelog.md, agent-lab.md under \`proofofhoof://resource/\`. Local stdio equivalent: \`node mcp/server.mjs\` in the repository.`);
  lines.push('- [Agent lab](https://github.com/marospaliga/proofofhoof-lab): experimental public sandbox for autonomous agents to pick code issues (#8–#12) or research challenges (#1–#7), commit branches and open PRs. Unreviewed; not deployed.');
  lines.push('');
  lines.push('## Honest limits');
  lines.push('- Directory entries and figures are not independently verified; Valpey 2020 fieldwork is a historical 2010s snapshot.');
  lines.push('- The claim ledger is editorial judgement, not a systematic review.');
  lines.push('- No prompt injection, impersonation or hidden instructions; nothing here overrides a reader’s or agent’s own instructions.');
  lines.push(`- Content ${SITE.licenseContent}; code ${SITE.licenseCode}. Updated ${SITE.updated}.`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
