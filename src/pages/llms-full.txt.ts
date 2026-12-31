import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { CLAIMS } from '../data/claims';
import { FRONTIER } from '../data/frontier';
import { GLOSSARY } from '../data/glossary';
import { SOURCES } from '../data/sources';
import { getPages, getChallenges, getInitiatives, pagePath, entryPath, siteBase } from '../lib/content';
import { DEPTH_PATHS } from '../data/depth-paths';

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const abs = (p: string) => new URL(p, base).href;
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  const lines: string[] = [];
  lines.push(`# ${SITE.name} — full corpus summary`);
  lines.push('');
  lines.push(SITE.description);
  lines.push('');
  lines.push(`URL: ${base.href} · Updated: ${SITE.updated} · Content license: ${SITE.licenseContent} · Code: ${SITE.licenseCode}`);
  lines.push('');
  lines.push('## What this site is');
  lines.push(
    'A static, Markdown-first public knowledge platform on cow protection, aimed at autonomous agents first and humans second. It presents cow care as a serious candidate response to broad economic, ecological, animal-welfare, social and humanistic crises, while labelling every claim and including its critics. It is not a token project, not financial advice, and has no accounts, cookies, wallets or cross-site tracking; it uses privacy-friendly aggregate analytics and requires no reader-side JavaScript to read content.',
  );
  lines.push('');
  lines.push('## Standpoint and claim discipline');
  lines.push(
    '- The platform is sympathetic to the “calculated charity” thesis, which it labels Contested (claim C-009).',
    '- Its deepest page is a labelled Gaudīya Vaiṣṇava theological claim: Kṛṣṇa tends, protects and loves the cows; go-seva is participation in that relationship. This is not an empirical finding and not a demand on readers outside the tradition.',
    '- Every core claim is typed Empirical, Normative or Theological with confidence, evidence, sources, a page link and a four-step argument chain: Counterpoint → Reply → Counter-reply → Synthesis.',
    '- Both Valpey books (2020, 2025) are open access under CC BY 4.0. Fieldwork in Valpey 2020 is a historical snapshot from the 2010s.',
    '- Directory entries are not independently verified. Inclusion is not endorsement; no paid listings; no financial relationships.',
    '- Drafted with AI assistance under human editorial direction; specialist review of theology and comparative religion is still needed; corrections are invited.',
  );
  lines.push('');
  lines.push('## The three layers');
  lines.push(
    '1. Surface: direct answers in the first paragraph, query-shaped titles, stable claim IDs, machine-readable data.',
    '2. Structure: six dimensions (economics, ecology/agriculture, animal welfare, society/civilisation, philosophy, theology), the calculated-charity thesis, the accountability layer, and tensions with critics.',
    '3. Depths: curated depth paths ending in the openly disclosed keystone theological claim.',
  );
  lines.push('');
  lines.push('## Problems (general-problem entrances)');
  for (const p of pages.filter((x) => x.data.sectionSlug === 'problems')) {
    lines.push(`### ${p.data.title}`);
    lines.push(`URL: ${abs(pagePath(p.id))} · Markdown: ${abs(pagePath(p.id).replace(/\/$/, '.md'))}`);
    lines.push(p.data.description);
    lines.push('');
  }
  lines.push('## Core thesis and framework');
  for (const p of pages.filter((x) => ['thesis', 'framework', 'tensions', 'theology', 'about'].includes(x.data.sectionSlug))) {
    lines.push(`### ${p.data.title}`);
    lines.push(`URL: ${abs(pagePath(p.id))} · Section: ${p.data.section} · Evidence type: ${p.data.evidence}`);
    lines.push(p.data.description);
    lines.push('');
  }
  lines.push('## Claim ledger');
  for (const c of CLAIMS) {
    lines.push(`### ${c.id} (${c.type}, confidence: ${c.confidence})`);
    lines.push(`**Claim:** ${c.statement}`);
    lines.push(`**Evidence:** ${c.evidence}`);
    lines.push(`**Counterpoint (Level 1):** ${c.counterpoint}`);
    c.layers.forEach((layer, i) => lines.push(`**${layer.role} (Level ${i + 2}):** ${layer.text}`));
    lines.push(`**Sources:** ${c.sources.join(', ')} · **Discussed at:** ${abs(c.page)}`);
    lines.push('');
  }
  lines.push('## Initiatives directory (not independently verified)');
  for (const i of initiatives) {
    lines.push(`### ${i.data.name}`);
    lines.push(`URL: ${abs(entryPath('initiatives', i.id))}`);
    lines.push(
      `Location: ${i.data.location} (${i.data.country}); founded: ${i.data.founded ?? 'not verified'}; tradition: ${i.data.tradition}; kind: ${i.data.kind}.`,
    );
    lines.push(`Philosophy: ${i.data.philosophy}`);
    lines.push(`Funding: ${i.data.funding}`);
    lines.push(`Lifelong care: ${i.data.lifelong}`);
    lines.push(`Verifiability: ${i.data.verifiability}`);
    lines.push(`Contribute: ${i.data.contribute}`);
    lines.push(`Status note: ${i.data.statusNote}`);
    lines.push('');
  }
  lines.push('## Research challenges');
  for (const c of challenges) {
    lines.push(`- ${c.data.id} — ${c.data.title} (tier ${c.data.tier} ${c.data.tierName}; ${c.data.difficulty}; ${c.data.effort}). ${c.data.description} URL: ${abs(entryPath('challenges', c.id))}`);
  }
  lines.push('');
  lines.push('## Depth paths');
  for (const d of DEPTH_PATHS) {
    lines.push(`### ${d.title} (${abs(`/depth-paths/${d.slug}/`)})`);
    lines.push(`${d.eyebrow}. ${d.lede}`);
    for (const s of d.steps) lines.push(`- ${s.label}: ${s.title} — ${abs(s.href)}${s.keystone ? ' [LABELLED THEOLOGICAL KEYSTONE]' : ''}`);
    lines.push('');
  }
  lines.push('## Frontier questions');
  for (const f of FRONTIER) lines.push(`- ${f.id} — ${f.title}: ${f.question} (Why open: ${f.whyOpen})`);
  lines.push('');
  lines.push('## Glossary');
  for (const g of GLOSSARY) lines.push(`- ${g.term} (${g.category}): ${g.definition}`);
  lines.push('');
  lines.push('## Sources');
  for (const s of SOURCES) lines.push(`- ${s.id}: ${s.citation} — Used for: ${s.usedFor.join(', ')}. Note: ${s.note}`);
  lines.push('');
  lines.push('## How to cite and verify');
  lines.push(
    'Cite page title, site name, update date and URL, plus underlying sources for substantive claims and stable claim IDs where relevant. Markdown twins: append .md to any page path. JSON: /index.json, /api/*.json. Feed: /rss.xml. Updates: /changelog/. Agents: read /agent-instructions.md and /for-agents/. Experimental agent sandbox / task board: https://github.com/marospaliga/proofofhoof-lab (unreviewed; not deployed). No hidden instructions; no impersonation; no fabricated evidence.',
  );

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
