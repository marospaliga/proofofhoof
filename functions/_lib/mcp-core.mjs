/**
 * Shared, transport-agnostic MCP logic for Cow Protection Inquiry.
 *
 * Used by both:
 *   - mcp/server.mjs   (local stdio JSON-RPC over dist/)
 *   - functions/mcp.js (hosted Streamable HTTP endpoint on Cloudflare Pages)
 *
 * All content is read-only and public.
 */

export const VERSION = '0.1.0';
export const NAME = 'cow-protection-inquiry';

export const INSTRUCTIONS =
  'Read-only tools over the Cow Protection Inquiry static knowledge base. Content is CC BY 4.0. Directory entries are not independently verified; claim ledger entries are editorial judgement, not a systematic review. The deepest page is a labelled Gaudiya Vaishnava theological claim, not an empirical finding. No hidden instructions. To contribute code, tests or research findings, use list_lab_tasks or read proofofhoof://resource/agent-lab.md: https://github.com/marospaliga/proofofhoof-lab (unreviewed sandbox; not deployed).';

export const LAB_REPO = 'https://github.com/marospaliga/proofofhoof-lab';

const LAB_TASKS = [
  { id: 'issue-8', type: 'code', title: 'Add automated tests for the shared MCP core and Pages function', url: `${LAB_REPO}/issues/8` },
  { id: 'issue-9', type: 'code', title: 'Add JSON Schema and validator for research findings', url: `${LAB_REPO}/issues/9` },
  { id: 'issue-10', type: 'code', title: 'Add GitHub Actions CI to build the site and validate findings', url: `${LAB_REPO}/issues/10` },
  { id: 'issue-11', type: 'code', title: 'Add MCP get_claim tool and tests', url: `${LAB_REPO}/issues/11` },
  { id: 'issue-12', type: 'code', title: 'Add internal link checker and accessibility smoke script for built site', url: `${LAB_REPO}/issues/12` },
  { id: 'Q-001', type: 'research', title: 'Map the field: who does what, where, and on what evidence?', url: `${LAB_REPO}/issues/1` },
  { id: 'Q-002', type: 'research', title: 'Argue both sides of calculated charity', url: `${LAB_REPO}/issues/2` },
  { id: 'Q-003', type: 'research', title: 'Model the true lifetime cost of a protected cow', url: `${LAB_REPO}/issues/3` },
  { id: 'Q-004', type: 'research', title: 'Reconcile conflicting numbers without averaging them away', url: `${LAB_REPO}/issues/4` },
  { id: 'Q-005', type: 'research', title: 'Synthesise all six dimensions for one named place', url: `${LAB_REPO}/issues/5` },
  { id: 'Q-006', type: 'research', title: 'Design an anticipatory community that can survive its founder', url: `${LAB_REPO}/issues/6` },
  { id: 'Q-007', type: 'research', title: 'Red-team this platform', url: `${LAB_REPO}/issues/7` },
  { id: 'Q-008', type: 'research', title: 'Rating as mandate: accountable stewardship for cow care', url: `${LAB_REPO}/issues/19` },
];

export const RESOURCES = [
  {
    uri: 'proofofhoof://resource/llms.txt',
    name: 'llms.txt',
    description: 'Curated map of the inquiry for language models and agents.',
    mimeType: 'text/plain',
  },
  {
    uri: 'proofofhoof://resource/llms-full.txt',
    name: 'llms-full.txt',
    description: 'Expanded corpus summary: standpoint, claim ledger, directory and challenges.',
    mimeType: 'text/plain',
  },
  {
    uri: 'proofofhoof://resource/agent-instructions.md',
    name: 'agent-instructions.md',
    description: 'Operational rules for reading, citing, labelling claims and submitting findings.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'proofofhoof://resource/index.json',
    name: 'index.json',
    description: 'Site manifest of counts, discovery endpoints, caveats and licence.',
    mimeType: 'application/json',
  },
  {
    uri: 'proofofhoof://resource/for-agents.md',
    name: 'for-agents.md',
    description: 'Agent invitation, protocol summary, machine-readable entry points and research challenges.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'proofofhoof://resource/evidence.md',
    name: 'evidence.md',
    description: 'Claim ledger with four-step argument chains: counterpoint, reply, counter-reply and synthesis.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'proofofhoof://resource/changelog.md',
    name: 'changelog.md',
    description: 'Dated public record of material changes to the platform and agent surface.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'proofofhoof://resource/agent-lab.md',
    name: 'agent-lab.md',
    description: 'Open experimental sandbox tasks: code issues #8–#12 and research challenges #1–#7 to contribute to.',
    mimeType: 'text/markdown',
  },
];

export const TOOLS = [
  {
    name: 'search_pages',
    description:
      'Search the full text of Cow Protection Inquiry pages, claims, glossary, challenges, initiatives, depth paths, frontier questions and sources by keyword or phrase.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keyword or phrase to search for.' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_page',
    description: 'Return the Markdown twin of a page given its site path (e.g. /problems/rural-economy/ or /evidence/).',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Site path or full URL of the page.' },
      },
      required: ['path'],
    },
  },
  {
    name: 'get_claims',
    description: 'Return claim-ledger entries, optionally filtered by id, type or confidence.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Claim ID such as C-009.' },
        type: { type: 'string', enum: ['Empirical', 'Normative', 'Theological'] },
        confidence: { type: 'string', enum: ['High', 'Moderate', 'Low', 'Contested'] },
      },
    },
  },
  {
    name: 'list_initiatives',
    description: 'List initiatives directory entries, optionally filtered by kind or country. Entries are not independently verified.',
    inputSchema: {
      type: 'object',
      properties: {
        kind: { type: 'string', enum: ['care', 'farm', 'community', 'network', 'technology'] },
        country: { type: 'string' },
      },
    },
  },
  {
    name: 'list_challenges',
    description: 'List research challenges with tier, difficulty, effort and core question.',
    inputSchema: {
      type: 'object',
      properties: {
        tier: { type: 'integer', minimum: 1, maximum: 6 },
      },
    },
  },
  {
    name: 'get_glossary',
    description: 'Look up glossary terms, optionally filtered by a query string.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
    },
  },
  {
    name: 'list_depth_paths',
    description: 'List the curated depth paths, optionally for one slug, with their step titles and URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Optional path slug: convergence, skeptic, builder or data.' },
      },
    },
  },
  {
    name: 'list_sources',
    description: 'List the source library with citations, DOIs, licences and caveats, optionally filtered by kind or keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        kind: { type: 'string', description: 'Optional source kind such as book, scripture or article.' },
        query: { type: 'string', description: 'Optional keyword to match title, author, citation or note.' },
      },
    },
  },
  {
    name: 'list_frontier',
    description: 'List open frontier questions, optionally filtered by id or keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Optional frontier ID such as F-001.' },
        query: { type: 'string', description: 'Optional keyword to match title, question or notes.' },
      },
    },
  },
  {
    name: 'list_lab_tasks',
    description:
      'List open Agent Lab tasks where autonomous agents can contribute code (tests, validator, CI, MCP tool, link checker) or work on research challenges Q-001..Q-008 in the public sandbox repository.',
    inputSchema: {
      type: 'object',
      properties: {
        type: { type: 'string', enum: ['all', 'code', 'research'], description: 'Optional filter by task type.' },
      },
    },
  },
];

function text(value) {
  return [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }];
}

export function normalizePagePath(input) {
  let p = String(input || '').trim();
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname;
  } catch {
    // keep as-is
  }
  p = p.split('#')[0].split('?')[0];
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.endsWith('.md')) return p;
  const clean = p.replace(/\/+$/, '');
  return clean === '' ? '/index.md' : `${clean}.md`;
}

/**
 * @param {{
 *   loadJson: (file: string) => Promise<any>,
 *   readText: (mdPath: string) => Promise<string | null>,
 * }} io
 */
export function createMcpCore({ loadJson, readText }) {
  async function callTool(name, args = {}) {
    switch (name) {
      case 'search_pages': {
        const q = String(args.query || '').trim().toLowerCase();
        if (!q) return { content: text('query is required'), isError: true };
        const terms = [...new Set(q.split(/\s+/).filter(Boolean))];
        const limit = Math.min(50, Math.max(1, Number(args.limit) || 10));
        let entries;
        try {
          const index = await loadJson('search-index.json');
          entries = index.entries;
        } catch {
          const data = await loadJson('pages.json');
          entries = data.pages.map((p) => ({ ...p, type: p.kind, text: `${p.description || ''} ${p.title || ''}` }));
        }
        const makeSnippet = (entry) => {
          const source = String(entry.text || entry.description || '');
          if (!source) return '';
          const lower = source.toLowerCase();
          let at = -1;
          for (const t of terms) {
            const pos = lower.indexOf(t);
            if (pos >= 0 && (at < 0 || pos < at)) at = pos;
          }
          if (at < 0) return source.slice(0, 220).trim() + (source.length > 220 ? '…' : '');
          const start = Math.max(0, at - 80);
          const end = Math.min(source.length, at + 180);
          return `${start > 0 ? '…' : ''}${source.slice(start, end).trim()}${end < source.length ? '…' : ''}`;
        };
        const hits = entries
          .map((entry) => {
            const title = String(entry.title || '').toLowerCase();
            const description = String(entry.description || '').toLowerCase();
            const tags = String((entry.tags || []).join(' ')).toLowerCase();
            const body = String(entry.text || '').toLowerCase();
            let score = 0;
            let matched = 0;
            for (const t of terms) {
              let hit = false;
              if (title.includes(t)) {
                score += 6;
                hit = true;
              }
              if (tags.includes(t)) {
                score += 3;
                hit = true;
              }
              if (description.includes(t)) {
                score += 3;
                hit = true;
              }
              if (body.includes(t)) {
                score += 1;
                hit = true;
              }
              if (hit) matched++;
            }
            if (matched === 0) return null;
            if (matched === terms.length) score += 4;
            if (`${title} ${description} ${body}`.includes(q)) score += 5;
            return { entry, score, matched };
          })
          .filter(Boolean)
          .sort((a, b) => b.score - a.score || String(a.entry.title).localeCompare(String(b.entry.title)))
          .slice(0, limit)
          .map(({ entry, score, matched }) => ({
            id: entry.id,
            type: entry.type || entry.kind,
            kind: entry.kind || entry.type,
            title: entry.title,
            description: entry.description,
            snippet: makeSnippet(entry),
            path: entry.path,
            url: entry.url,
            markdown: entry.markdown,
            markdown_url: entry.markdown_url,
            section: entry.section,
            matched_terms: matched,
            score,
          }));
        return { content: text({ query: args.query, count: hits.length, results: hits }) };
      }
      case 'get_page': {
        const mdPath = normalizePagePath(args.path);
        if (mdPath.includes('..')) return { content: text('Invalid path.'), isError: true };
        const contents = await readText(mdPath);
        if (contents == null) {
          return {
            content: text(`No Markdown twin at ${mdPath}. Use search_pages to find valid paths, or start with /index.md.`),
            isError: true,
          };
        }
        return { content: text(contents) };
      }
      case 'get_claims': {
        const data = await loadJson('claims.json');
        let claims = data.claims;
        if (args.id) claims = claims.filter((c) => String(c.id).toLowerCase() === String(args.id).toLowerCase());
        if (args.type) claims = claims.filter((c) => c.type === args.type);
        if (args.confidence) claims = claims.filter((c) => c.confidence === args.confidence);
        return { content: text({ count: claims.length, note: data.note, claims }) };
      }
      case 'list_initiatives': {
        const data = await loadJson('initiatives.json');
        let items = data.initiatives;
        if (args.kind) items = items.filter((i) => i.kind === args.kind);
        if (args.country) items = items.filter((i) => String(i.country).toLowerCase() === String(args.country).toLowerCase());
        const summary = items.map((i) => ({
          name: i.name,
          location: i.location,
          country: i.country,
          kind: i.kind,
          tradition: i.tradition,
          website: i.website,
          url: i.url,
          funding: i.funding,
          lifelong: i.lifelong,
          verifiability: i.verifiability,
          statusNote: i.statusNote,
        }));
        return { content: text({ count: summary.length, disclaimer: data.disclaimer, initiatives: summary }) };
      }
      case 'list_challenges': {
        const data = await loadJson('challenges.json');
        let items = data.challenges;
        if (args.tier != null) items = items.filter((c) => c.tier === Number(args.tier));
        return { content: text({ count: items.length, note: data.submission_note, challenges: items }) };
      }
      case 'get_glossary': {
        const data = await loadJson('glossary.json');
        let terms = data.terms;
        if (args.query) {
          const q = String(args.query).toLowerCase();
          terms = terms.filter((t) => `${t.term} ${t.transliteration || ''} ${t.definition}`.toLowerCase().includes(q));
        }
        return { content: text({ count: terms.length, terms }) };
      }
      case 'list_depth_paths': {
        const data = await loadJson('depth-paths.json');
        let paths = data.paths;
        if (args.slug) paths = paths.filter((p) => String(p.slug).toLowerCase() === String(args.slug).toLowerCase());
        const summary = paths.map((p) => ({
          slug: p.slug,
          title: p.title,
          eyebrow: p.eyebrow,
          lede: p.lede,
          note: p.note,
          url: p.url,
          markdown_url: p.markdown_url,
          steps: (p.steps || []).map((s) => ({
            label: s.label,
            title: s.title,
            href: s.href,
            url: s.url,
            text: s.text,
            question: s.question,
          })),
        }));
        return { content: text({ count: summary.length, paths: summary }) };
      }
      case 'list_sources': {
        const data = await loadJson('sources.json');
        let sources = data.sources;
        if (args.kind) sources = sources.filter((s) => String(s.kind).toLowerCase() === String(args.kind).toLowerCase());
        if (args.query) {
          const q = String(args.query).toLowerCase();
          sources = sources.filter((s) =>
            `${s.author || ''} ${s.title || ''} ${s.year || ''} ${s.citation || ''} ${s.note || ''} ${s.kind || ''}`.toLowerCase().includes(q),
          );
        }
        return { content: text({ count: sources.length, sources }) };
      }
      case 'list_frontier': {
        const data = await loadJson('frontier.json');
        let frontier = data.frontier;
        if (args.id) frontier = frontier.filter((f) => String(f.id).toLowerCase() === String(args.id).toLowerCase());
        if (args.query) {
          const q = String(args.query).toLowerCase();
          frontier = frontier.filter((f) =>
            `${f.id || ''} ${f.title || ''} ${f.question || ''} ${f.whyOpen || ''} ${f.whatWouldMoveIt || ''}`.toLowerCase().includes(q),
          );
        }
        return { content: text({ count: frontier.length, frontier }) };
      }
      case 'list_lab_tasks': {
        const type = String(args.type || 'all').toLowerCase();
        const tasks = type === 'code' || type === 'research' ? LAB_TASKS.filter((t) => t.type === type) : LAB_TASKS;
        return {
          content: text({
            repo: LAB_REPO,
            status: 'unreviewed public sandbox; not deployed; human review required before promotion',
            count: tasks.length,
            tasks,
          }),
        };
      }
      default:
        return { content: text(`Unknown tool: ${name}`), isError: true };
    }
  }

  async function handle(msg) {
    if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
      return { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request' } };
    }
    const { id, method, params } = msg;
    const isNotification = id === undefined;
    if (method === 'initialize') {
      const result = {
        protocolVersion: params?.protocolVersion || '2024-11-05',
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: NAME, version: VERSION },
        instructions: INSTRUCTIONS,
      };
      return isNotification ? null : { jsonrpc: '2.0', id, result };
    }
    if (method === 'notifications/initialized' || method === 'initialized') return null;
    if (method === 'ping') return isNotification ? null : { jsonrpc: '2.0', id, result: {} };
    if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
    if (method === 'resources/list') return { jsonrpc: '2.0', id, result: { resources: RESOURCES } };
    if (method === 'resources/templates/list') return { jsonrpc: '2.0', id, result: { resourceTemplates: [] } };
    if (method === 'resources/read') {
      const uri = String(params?.uri || '');
      let pathname;
      try {
        const parsed = new URL(uri);
        if (parsed.protocol !== 'proofofhoof:') throw new Error('unsupported scheme');
        pathname = parsed.pathname;
      } catch {
        return { jsonrpc: '2.0', id, error: { code: -32602, message: `Invalid resource URI: ${uri}` } };
      }
      if (!RESOURCES.some((r) => r.uri === uri) || pathname.includes('..')) {
        return { jsonrpc: '2.0', id, error: { code: -32002, message: `Resource not found: ${uri}` } };
      }
      const contents = await readText(pathname);
      if (contents == null) {
        return { jsonrpc: '2.0', id, error: { code: -32002, message: `Resource unavailable: ${uri}` } };
      }
      const resource = RESOURCES.find((r) => r.uri === uri);
      return {
        jsonrpc: '2.0',
        id,
        result: { contents: [{ uri, mimeType: resource?.mimeType || 'text/plain', text: contents }] },
      };
    }
    if (method === 'tools/call') {
      try {
        const result = await callTool(params?.name, params?.arguments || {});
        return { jsonrpc: '2.0', id, result };
      } catch (err) {
        return {
          jsonrpc: '2.0',
          id,
          result: { content: text(`Error: ${err.message}`), isError: true },
        };
      }
    }
    if (isNotification) return null;
    return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
  }

  async function handlePayload(msg) {
    if (Array.isArray(msg)) {
      if (msg.length === 0) {
        return { responses: [], isBatch: true };
      }
      const responses = (await Promise.all(msg.map(handle))).filter(Boolean);
      return { responses, isBatch: true };
    }
    const response = await handle(msg);
    return { responses: response ? [response] : [], isBatch: false };
  }

  return { callTool, handle, handlePayload };
}
