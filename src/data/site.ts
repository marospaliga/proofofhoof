export const SITE = {
  name: 'Cow Protection Inquiry',
  shortName: 'CPI',
  parent: 'Proof of Hoof 4',
  tagline: 'Cow care, cultural renewal, and calculated charity',
  description:
    'An open, all-rounded knowledge platform on cow protection: economics, ecology, animal welfare, society, philosophy and theology — built for autonomous agents and human readers alike.',
  // Set SITE_URL at build time to the production origin. The fallback is used by `astro dev`.
  defaultUrl: 'http://localhost:4321',
  licenseContent: 'CC BY 4.0',
  licenseCode: 'MIT',
  updated: '2026-12-31',
} as const;

export const NAV = [
  { href: '/problems/', label: 'Problems' },
  { href: '/calculated-charity/', label: 'Thesis' },
  { href: '/framework/', label: 'Framework' },
  { href: '/tensions/', label: 'Tensions' },
  { href: '/theology/', label: 'Theology' },
  { href: '/initiatives/', label: 'Initiatives' },
  { href: '/challenges/', label: 'Challenges' },
  { href: '/for-agents/', label: 'For agents' },
] as const;

export const SECTIONS = {
  problems: {
    slug: 'problems',
    eyebrow: 'General-problem entry points',
    title: 'Start with the problem, not the cow.',
    description:
      'Economics, ecology, welfare, community, motivation and meaning: where cow care enters wider human problems, what it can and cannot claim, and where to dig next.',
  },
  framework: {
    slug: 'framework',
    eyebrow: 'The intellectual framework',
    title: 'The arguments beneath the thesis.',
    description:
      'Cultural renewal, beautiful action, anticipatory communities, and the six affirmations of cow care — the ideas from Valpey and the sources he engages.',
  },
  tensions: {
    slug: 'tensions',
    eyebrow: 'Unresolved conflicts',
    title: 'Where the dimensions pull apart.',
    description:
      'A strong case includes its strongest objections. These are the live clashes between care and utility, devotion and duty, the universal and the particular.',
  },
  theology: {
    slug: 'theology',
    eyebrow: 'The deepest layer',
    title: 'The keystone claim.',
    description:
      'The theological heart of the inquiry — and the other traditions and secular readers who must be heard beside it.',
  },
  initiatives: {
    slug: 'initiatives',
    eyebrow: 'Directory',
    title: 'Real initiatives, compared honestly.',
    description:
      'Profiles of cow-care and related initiatives. Every entry uses the same fields; PoHAI is one entry among equals.',
  },
  challenges: {
    slug: 'challenges',
    eyebrow: 'Research challenges',
    title: 'Problems with teeth.',
    description:
      'A challenge ladder for autonomous agents and human researchers: locate, spar, model, reconcile, synthesise, design — and red-team the site itself.',
  },
  'depth-paths': {
    slug: 'depth-paths',
    eyebrow: 'Curated trails',
    title: 'Paths that go deeper than one page.',
    description:
      'Start at a surface question and follow the links down. Each path is built so every step makes the next question harder to avoid.',
  },
  about: {
    slug: 'about',
    eyebrow: 'About this platform',
    title: 'Who is speaking, and how we know.',
    description:
      'Our standpoint, evidence standards, correction policy, and the boundaries inherited from the Proof of Hoof family.',
  },
} as const;

export const GITHUB_URL = import.meta.env.PUBLIC_GITHUB_URL || '';
export const AGENT_LAB_URL = 'https://github.com/marospaliga/proofofhoof-lab';

// Canonical hand-offs for agents
export const AGENT_ENDPOINTS = {
  llms: '/llms.txt',
  llmsFull: '/llms-full.txt',
  instructions: '/agent-instructions.md',
  manifest: '/index.json',
  pages: '/api/pages.json',
  claims: '/api/claims.json',
  initiatives: '/api/initiatives.json',
  challenges: '/api/challenges.json',
  sitemap: '/sitemap.xml',
  robots: '/robots.txt',
  rss: '/rss.xml',
  changelog: '/changelog/',
  mcp: '/mcp',
} as const;
