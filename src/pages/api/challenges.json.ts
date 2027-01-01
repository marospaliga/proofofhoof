import type { APIRoute } from 'astro';
import { getChallenges, entryPath, siteBase } from '../../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const items = await getChallenges();
  return new Response(
    JSON.stringify(
      {
        generated: '2027-01-01',
        license: 'CC BY 4.0',
        submission_note:
          'Each challenge page states its required outputs and rubric. The public findings registry is proposed but not yet live; until then submit via the public repository issue tracker: https://github.com/marospaliga/proofofhoof/issues.',
        count: items.length,
        challenges: items.map((c) => ({
          id: c.data.id,
          title: c.data.title,
          description: c.data.description,
          tier: c.data.tier,
          tier_name: c.data.tierName,
          difficulty: c.data.difficulty,
          effort: c.data.effort,
          question: c.data.question,
          tags: c.data.tags,
          url: new URL(entryPath('challenges', c.id), base).href,
          markdown_url: new URL(`/challenges/${c.id}.md`, base).href,
        })),
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
