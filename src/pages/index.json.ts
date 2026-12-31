import type { APIRoute } from 'astro';
import { CLAIMS } from '../data/claims';
import { FRONTIER } from '../data/frontier';
import { GLOSSARY } from '../data/glossary';
import { SOURCES } from '../data/sources';
import { DEPTH_PATHS } from '../data/depth-paths';
import { SITE } from '../data/site';
import { getPages, getChallenges, getInitiatives, siteBase } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const abs = (p: string) => new URL(p, base).href;
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();
  const manifest = {
    name: SITE.name,
    alternate_name: SITE.parent,
    description: SITE.description,
    url: base.href,
    updated: SITE.updated,
    language: 'en',
    license: { content: SITE.licenseContent, code: SITE.licenseCode, content_url: 'https://creativecommons.org/licenses/by/4.0/' },
    standpoint:
      'Sympathetic to the contestable “calculated charity” thesis; deepest page is a labelled Gaudīya Vaiṣṇava theological claim; critics and other traditions included. Drafted with AI assistance under human editorial direction.',
    counts: {
      content_pages: pages.length,
      claims: CLAIMS.length,
      initiatives: initiatives.length,
      challenges: challenges.length,
      glossary_terms: GLOSSARY.length,
      sources: SOURCES.length,
      frontier_questions: FRONTIER.length,
      depth_paths: DEPTH_PATHS.length,
    },
    discovery: {
      llms_txt: abs('/llms.txt'),
      llms_full_txt: abs('/llms-full.txt'),
      agent_instructions: abs('/agent-instructions.md'),
      sitemap: abs('/sitemap.xml'),
      rss: abs('/rss.xml'),
      changelog: abs('/changelog/'),
      agent_lab: 'https://github.com/marospaliga/proofofhoof-lab',
      robots: abs('/robots.txt'),
      markdown_twins: 'Append .md to any page path (root: /index.md).',
      agent_card: abs('/.well-known/agent-card.json'),
      mcp_endpoint: abs('/mcp'),
      mcp_manifest: abs('/mcp/manifest.json'),
      json_ld: 'Embedded in HTML pages (WebSite, WebPage, Article, FAQPage, DefinedTermSet, ItemList, LearningResource, Organization).',
    },
    endpoints: {
      search_index: abs('/api/search-index.json'),
      pages: abs('/api/pages.json'),
      claims: abs('/api/claims.json'),
      initiatives: abs('/api/initiatives.json'),
      challenges: abs('/api/challenges.json'),
      glossary: abs('/api/glossary.json'),
      sources: abs('/api/sources.json'),
      frontier: abs('/api/frontier.json'),
      depth_paths: abs('/api/depth-paths.json'),
      manifest: abs('/index.json'),
    },
    caveats: [
      'Directory entries are not independently verified.',
      'Figures from Valpey 2020 are historical snapshots from the 2010s, not current data.',
      'Confidence in the claim ledger is editorial judgement, not a systematic review.',
      'No live A2A JSON-RPC endpoint or live findings registry is claimed. A read-only hosted MCP endpoint (Streamable HTTP) is available at /mcp.',
      'Nothing here is legal, financial or veterinary advice.',
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
