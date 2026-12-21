import { api } from '../services/api';

const FIRM_INFO = {
  name: 'Matrix Law Offices',
  founded: 1990,
  proprietor: 'Advocate Sandip Choraria',
  barEnrollment: 'Bar Council of West Bengal (2002)',
  education: 'University of Calcutta',
  publicAppointment:
    'Former Senior Standing Counsel for the Ministry of Finance (CBIC), Calcutta High Court (appointed December 7, 2020)',
  address: 'Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49, Kolkata – 700001, West Bengal, India',
  presence: ['Kolkata', 'Mumbai', 'Indore'],
  phone: '+91 97480 22880',
  email: 'contact@matrixlawoffices.com',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  website: 'https://matrixlawoffices.com/',
};

const PRACTICE_AREAS = [
  'GST & Indirect Tax Law',
  'Customs Law',
  'Direct Tax',
  'Insolvency and Bankruptcy Code (NCLT / NCLAT)',
  'Commercial and Corporate Law',
  'Arbitration & Mediation',
  'Real Estate & Property Law',
  'Contract Drafting & Vetting',
  'Banking & Finance',
];

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/practice-areas',
  '/team',
  '/judgements',
  '/blog',
  '/contact',
  '/terms',
  '/privacy',
  '/disclaimer',
];

let registered = false;

export async function registerWebMcpTools() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  if (registered || window.__matrixWebMcpRegistered) {
    return;
  }

  const hasDocContext = Boolean(
    document.modelContext && typeof document.modelContext.registerTool === 'function'
  );
  const hasNavContext = Boolean(
    typeof navigator !== 'undefined' &&
      navigator.modelContext &&
      typeof navigator.modelContext.registerTool === 'function'
  );

  if (!hasDocContext && !hasNavContext) {
    return;
  }

  registered = true;
  window.__matrixWebMcpRegistered = true;

  const tools = [
    {
      name: 'get_firm_info',
      description:
        'Get verified firm details, address, phone number, email, office hours, presence, and leadership for Matrix Law Offices (Kolkata).',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => JSON.stringify(FIRM_INFO),
    },
    {
      name: 'get_practice_areas',
      description:
        'List the legal practice areas handled by Matrix Law Offices across Kolkata, Mumbai, and Indore.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => JSON.stringify({ practiceAreas: PRACTICE_AREAS }),
    },
    {
      name: 'get_latest_judgements',
      description:
        'Fetch live Calcutta High Court judgments covering GST, customs, excise, direct tax, NCLT, and commercial matters.',
      inputSchema: {
        type: 'object',
        properties: {
          limit: {
            type: 'number',
            description: 'Maximum number of judgments to return (1 to 18).',
          },
        },
      },
      execute: async ({ limit = 10 } = {}) => {
        const res = await api.get('/api/judgements');
        if (!res?.success || !Array.isArray(res.items)) {
          return JSON.stringify({ error: res?.message || 'Unable to load judgments right now.' });
        }
        const safeLimit = Math.max(1, Math.min(18, Number(limit) || 10));
        return JSON.stringify({
          court: res.court || 'Calcutta High Court',
          updatedAt: res.updatedAt,
          items: res.items.slice(0, safeLimit),
        });
      },
    },
    {
      name: 'get_latest_legal_blogs',
      description:
        'Fetch live Indian legal and tax blog articles covering GST, customs, excise, direct tax, corporate law, and NCLT.',
      inputSchema: {
        type: 'object',
        properties: {
          limit: {
            type: 'number',
            description: 'Maximum number of articles to return (1 to 16).',
          },
        },
      },
      execute: async ({ limit = 10 } = {}) => {
        const res = await api.get('/api/blogs');
        if (!res?.success || !Array.isArray(res.items)) {
          return JSON.stringify({ error: res?.message || 'Unable to load blog articles right now.' });
        }
        const safeLimit = Math.max(1, Math.min(16, Number(limit) || 10));
        return JSON.stringify({
          updatedAt: res.updatedAt,
          items: res.items.slice(0, safeLimit),
        });
      },
    },
    {
      name: 'navigate_to_page',
      description:
        'Navigate the browser to a public page on Matrix Law Offices (/, /about, /practice-areas, /team, /judgements, /blog, /contact, /terms, /privacy, /disclaimer).',
      inputSchema: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            enum: PUBLIC_ROUTES,
            description: 'The target public route path.',
          },
        },
        required: ['path'],
      },
      execute: async ({ path } = {}) => {
        if (!PUBLIC_ROUTES.includes(path)) {
          return JSON.stringify({ error: `Unsupported route: ${path}` });
        }
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
        return JSON.stringify({ navigatedTo: path });
      },
    },
  ];

  for (const tool of tools) {
    try {
      if (hasDocContext) {
        await document.modelContext.registerTool(tool);
      } else if (hasNavContext) {
        await navigator.modelContext.registerTool(tool);
      }
    } catch {
      // Ignore individual registration failures in experimental browser implementations
    }
  }
}
