import type { APIRoute } from 'astro';
import { getPages, getChallenges, getInitiatives, pagePath, entryPath, siteBase } from '../lib/content';
import { DEPTH_PATHS } from '../data/depth-paths';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  const entries: { path: string; lastmod: string; priority: string }[] = [
    { path: '/', lastmod: '2027-01-01', priority: '1.0' },
    { path: '/for-agents/', lastmod: '2027-01-01', priority: '0.9' },
    { path: '/changelog/', lastmod: '2027-01-01', priority: '0.6' },
    { path: '/problems/', lastmod: '2026-12-30', priority: '0.9' },
    { path: '/framework/', lastmod: '2026-12-30', priority: '0.8' },
    { path: '/tensions/', lastmod: '2026-12-30', priority: '0.8' },
    { path: '/theology/', lastmod: '2026-12-30', priority: '0.8' },
    { path: '/about/', lastmod: '2026-12-31', priority: '0.5' },
    { path: '/depth-paths/', lastmod: '2026-12-30', priority: '0.8' },
    { path: '/challenges/', lastmod: '2026-12-30', priority: '0.8' },
    { path: '/initiatives/', lastmod: '2026-12-30', priority: '0.8' },
    { path: '/evidence/', lastmod: '2026-12-30', priority: '0.9' },
    { path: '/frontier/', lastmod: '2026-12-30', priority: '0.7' },
    { path: '/glossary/', lastmod: '2026-12-30', priority: '0.7' },
    { path: '/sources/', lastmod: '2026-12-30', priority: '0.7' },
  ];
  for (const p of pages) entries.push({ path: pagePath(p.id), lastmod: p.data.updated, priority: '0.7' });
  for (const d of DEPTH_PATHS) entries.push({ path: `/depth-paths/${d.slug}/`, lastmod: '2026-12-30', priority: '0.7' });
  for (const c of challenges) entries.push({ path: entryPath('challenges', c.id), lastmod: '2026-12-30', priority: '0.7' });
  for (const i of initiatives) entries.push({ path: entryPath('initiatives', i.id), lastmod: i.data.updated, priority: '0.6' });

  // de-duplicate by path
  const seen = new Set<string>();
  const unique = entries.filter((e) => (seen.has(e.path) ? false : (seen.add(e.path), true)));

  const body = unique
    .map(
      (e) =>
        `  <url>\n    <loc>${esc(new URL(e.path, base).href)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
