const CACHE_TTL_MS = 20 * 60 * 1000; // 20 minutes
const FETCH_TIMEOUT_MS = 8000;

const cache = {
  judgements: { data: null, updatedAt: 0 },
  blogs: { data: null, updatedAt: 0 },
};

const JUDGEMENT_FEEDS = [
  {
    url: 'https://news.google.com/rss/search?q=%22Calcutta+High+Court%22+(GST+OR+%22income+tax%22+OR+customs+OR+excise+OR+NCLT+OR+arbitration+OR+commercial)&hl=en-IN&gl=IN&ceid=IN:en',
    defaultSource: 'Google News India',
  },
  {
    url: 'https://news.google.com/rss/search?q=%22Calcutta+High+Court%22+(judgment+OR+ruling+OR+order+OR+verdict)&hl=en-IN&gl=IN&ceid=IN:en',
    defaultSource: 'Google News India',
  },
];

const BLOG_FEEDS = [
  {
    url: 'https://taxguru.in/goods-and-service-tax/feed/',
    defaultSource: 'TaxGuru',
    type: 'taxguru',
    fixedTag: 'GST & Indirect Tax',
  },
  {
    url: 'https://taxguru.in/custom-duty/feed/',
    defaultSource: 'TaxGuru',
    type: 'taxguru',
    fixedTag: 'Customs & Excise',
  },
  {
    url: 'https://taxguru.in/company-law/feed/',
    defaultSource: 'TaxGuru',
    type: 'taxguru',
    fixedTag: 'Corporate & NCLT',
  },
  {
    url: 'https://taxguru.in/feed/',
    defaultSource: 'TaxGuru',
    type: 'taxguru',
    fixedTag: null,
  },
  {
    url: 'https://news.google.com/rss/search?q=India+(arbitration+OR+mediation+OR+%22commercial+suit%22+OR+IBC)+legal+analysis&hl=en-IN&gl=IN&ceid=IN:en',
    defaultSource: 'Google News India',
    type: 'gnews',
    fixedTag: 'Commercial & ADR',
  },
];

function decodeEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'");
}

function stripHtml(str = '') {
  return decodeEntities(str)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tagName) {
  const regex = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function extractAllTags(block, tagName) {
  const regex = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'gi');
  const values = [];
  let match;
  while ((match = regex.exec(block)) !== null) {
    values.push(stripHtml(match[1]));
  }
  return values;
}

function cleanGoogleTitle(rawTitle, source) {
  let title = stripHtml(rawTitle);
  if (source && title.endsWith(` - ${source}`)) {
    title = title.slice(0, -(` - ${source}`.length)).trim();
  } else {
    const lastDash = title.lastIndexOf(' - ');
    if (lastDash > 35) {
      title = title.slice(0, lastDash).trim();
    }
  }
  return title;
}

function safeUrl(url = '') {
  const cleaned = decodeEntities(url).trim();
  return /^https?:\/\//i.test(cleaned) ? cleaned : '';
}

function formatDate(dateStr) {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return { formatted: '', timestamp: 0 };
  }
  return {
    formatted: parsed.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    timestamp: parsed.getTime(),
  };
}

function categorizeJudgement(title, excerpt) {
  const text = `${title} ${excerpt}`.toLowerCase();
  if (/\bgst\b|cgst|sgst|igst|input tax|itc|indirect tax|vat\b|service tax/.test(text)) return 'GST & Indirect Tax';
  if (/customs|excise|cbic|tariff|smuggling|import|export|duty/.test(text)) return 'Customs & Excise';
  if (/income tax|direct tax|\bitat\b|assessment|reassessment|tds\b/.test(text)) return 'Direct Tax';
  if (/nclt|nclat|ibc|insolvency|cirp|liquidation|companies act|winding up/.test(text)) return 'Insolvency & NCLT';
  if (/arbitrat|mediat|conciliat|award/.test(text)) return 'Arbitration';
  if (/commercial|contract|tender|company|corporate|shareholder|bank|sarfaesi|cheque/.test(text)) return 'Commercial & Corporate';
  if (/property|land|real estate|eviction|tenant|mutation|rera|title/.test(text)) return 'Property & Civil';
  return 'Calcutta HC';
}

function categorizeBlog(title, excerpt, categories = []) {
  const text = `${title} ${excerpt} ${categories.join(' ')}`.toLowerCase();
  if (/\bgst\b|cgst|sgst|igst|input tax|itc|indirect tax|vat\b|service tax/.test(text)) return 'GST & Indirect Tax';
  if (/customs|excise|cbic|foreign trade|dgft|import|export/.test(text)) return 'Customs & Excise';
  if (/income tax|direct tax|tds\b|capital gain|itr\b|finance bill|transfer pricing/.test(text)) return 'Direct Tax';
  if (/nclt|nclat|ibc|insolvency|cirp|company law|companies act|sebi|corporate|mca/.test(text)) return 'Corporate & NCLT';
  if (/arbitrat|mediat|commercial|contract|litigation/.test(text)) return 'Commercial & ADR';
  if (/real estate|rera|property/.test(text)) return 'Real Estate';
  return 'Legal Updates';
}

function detectJudgementType(title) {
  const t = title.toLowerCase();
  if (/notice|circular|roster|notification|hearing|adjourns|lists/.test(t)) return 'updates';
  if (/quashes|sets aside|upholds|dismisses|allows|holds|rules|directs|orders|grants/.test(t)) return 'ruling';
  return 'ruling';
}

function estimateReadTime(text) {
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(3, Math.min(8, Math.round(words / 22) + 2));
  return `${minutes} min read`;
}

function parseRssItems(xml, defaultSource) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const block of itemMatches) {
    const rawTitle = extractTag(block, 'title');
    const link = safeUrl(extractTag(block, 'link'));
    const pubDate = extractTag(block, 'pubDate');
    const rawDesc = extractTag(block, 'description');
    const rawSource = stripHtml(extractTag(block, 'source')) || defaultSource;
    const rawAuthor = stripHtml(extractTag(block, 'dc:creator'));
    const categories = extractAllTags(block, 'category');

    if (!rawTitle || !link) continue;

    const title = cleanGoogleTitle(rawTitle, rawSource);
    const { formatted, timestamp } = formatDate(pubDate);

    // Strip TaxGuru boilerplate / Google News duplicate title descriptions
    let excerpt = stripHtml(rawDesc)
      .replace(/The post .*? appeared first on .*?\.?$/i, '')
      .replace(/\s*Read more\s*$/i, '')
      .trim();

    const normalizedTitle = title.toLowerCase().replace(/[^a-z0-9]/g, '');
    const normalizedExcerpt = excerpt.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (
      !excerpt ||
      excerpt.length < 30 ||
      normalizedExcerpt.startsWith(normalizedTitle.slice(0, Math.min(40, normalizedTitle.length)))
    ) {
      excerpt = '';
    } else if (excerpt.length > 220) {
      excerpt = `${excerpt.slice(0, 217).trimEnd()}...`;
    }

    items.push({
      title,
      link,
      date: formatted || 'Recent',
      timestamp,
      source: rawSource,
      author: rawAuthor,
      categories,
      excerpt,
    });
  }

  return items;
}

async function fetchFeedXml(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; MatrixLawOffices/1.0; +https://matrixlawoffices.com)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
    });
    if (!response.ok) {
      throw new Error(`Feed responded with ${response.status}`);
    }
    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

function dedupeByTitle(items) {
  const seen = new Set();
  const unique = [];
  for (const item of items) {
    const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 65);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }
  return unique;
}

export async function getCalcuttaJudgements({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cache.judgements.data && now - cache.judgements.updatedAt < CACHE_TTL_MS) {
    return {
      items: cache.judgements.data,
      updatedAt: new Date(cache.judgements.updatedAt).toISOString(),
      cached: true,
    };
  }

  const results = await Promise.allSettled(
    JUDGEMENT_FEEDS.map(async (feed) => {
      const xml = await fetchFeedXml(feed.url);
      return parseRssItems(xml, feed.defaultSource);
    })
  );

  const combined = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value)
    .filter((item) => /calcutta\s+high\s+court|calcutta\s+hc|cal\s+hc/i.test(`${item.title} ${item.excerpt}`));

  const relevanceScore = (cat) => {
    if (['GST & Indirect Tax', 'Customs & Excise', 'Direct Tax'].includes(cat)) return 3;
    if (['Insolvency & NCLT', 'Arbitration', 'Commercial & Corporate'].includes(cat)) return 2;
    return 1;
  };

  const sorted = dedupeByTitle(combined)
    .map((item) => ({
      ...item,
      category: categorizeJudgement(item.title, item.excerpt),
    }))
    .sort((a, b) => {
      const diff = relevanceScore(b.category) - relevanceScore(a.category);
      // Favor core practice areas when within 45 days of each other
      if (diff !== 0 && Math.abs(a.timestamp - b.timestamp) < 45 * 24 * 60 * 60 * 1000) {
        return diff;
      }
      return b.timestamp - a.timestamp;
    })
    .slice(0, 18)
    .map((item, idx) => ({
      id: `chc-${item.timestamp}-${idx}`,
      title: item.title,
      category: item.category,
      court: 'Calcutta High Court',
      source: item.source,
      date: item.date,
      timestamp: item.timestamp,
      excerpt:
        item.excerpt ||
        `Calcutta High Court update reported by ${item.source}. Open the full report to read the order details and legal reasoning.`,
      link: item.link,
      type: detectJudgementType(item.title),
    }));

  if (sorted.length > 0) {
    cache.judgements = { data: sorted, updatedAt: now };
    return {
      items: sorted,
      updatedAt: new Date(now).toISOString(),
      cached: false,
    };
  }

  if (cache.judgements.data) {
    return {
      items: cache.judgements.data,
      updatedAt: new Date(cache.judgements.updatedAt).toISOString(),
      cached: true,
      stale: true,
    };
  }

  throw new Error('Unable to fetch latest Calcutta High Court judgments right now.');
}

export async function getIndiaLegalBlogs({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cache.blogs.data && now - cache.blogs.updatedAt < CACHE_TTL_MS) {
    return {
      items: cache.blogs.data,
      updatedAt: new Date(cache.blogs.updatedAt).toISOString(),
      cached: true,
    };
  }

  const results = await Promise.allSettled(
    BLOG_FEEDS.map(async (feed) => {
      const xml = await fetchFeedXml(feed.url);
      return parseRssItems(xml, feed.defaultSource)
        .slice(0, feed.fixedTag ? 5 : 6)
        .map((item) => ({
          ...item,
          feedType: feed.type,
          fixedTag: feed.fixedTag,
        }));
    })
  );

  const combined = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value);

  // Deduplicate and build balanced mix across Indian tax, corporate, customs, and ADR topics
  const unique = dedupeByTitle(combined).sort((a, b) => b.timestamp - a.timestamp);
  const perCategoryCap = 4;
  const categoryCounts = new Map();
  const balanced = [];

  for (const item of unique) {
    const tag = item.fixedTag || categorizeBlog(item.title, item.excerpt, item.categories);
    const count = categoryCounts.get(tag) || 0;
    if (count >= perCategoryCap) continue;
    categoryCounts.set(tag, count + 1);
    balanced.push({ ...item, tag });
    if (balanced.length >= 16) break;
  }

  // Ensure a GST & Indirect Tax or TaxGuru article leads as the featured article
  balanced.sort((a, b) => {
    const aPriority = a.tag === 'GST & Indirect Tax' ? 2 : a.feedType === 'taxguru' ? 1 : 0;
    const bPriority = b.tag === 'GST & Indirect Tax' ? 2 : b.feedType === 'taxguru' ? 1 : 0;
    if (aPriority !== bPriority && Math.abs(a.timestamp - b.timestamp) < 14 * 24 * 60 * 60 * 1000) {
      return bPriority - aPriority;
    }
    return b.timestamp - a.timestamp;
  });

  const sorted = balanced.map((item, idx) => {
    const byline = item.author && item.author !== item.source ? ` by ${item.author}` : '';
    const cleanedTitle = item.title
      .replace(/^(Goods and Services Tax|Income Tax|Company Law|Customs|Custom Duty|Excise|Corporate Law|GST)\s*\|\s*/i, '')
      .trim();
    return {
      id: `blog-${item.timestamp}-${idx}`,
      title: cleanedTitle || item.title,
      date: item.date,
      timestamp: item.timestamp,
      summary:
        item.excerpt ||
        `Published on ${item.source}${byline} — recent Indian legal analysis covering ${item.tag.toLowerCase()} developments.`,
      tag: item.tag,
      source: item.source,
      author: item.author || item.source,
      readTime: estimateReadTime(`${cleanedTitle || item.title} ${item.excerpt}`),
      link: item.link,
    };
  });

  if (sorted.length > 0) {
    cache.blogs = { data: sorted, updatedAt: now };
    return {
      items: sorted,
      updatedAt: new Date(now).toISOString(),
      cached: false,
    };
  }

  if (cache.blogs.data) {
    return {
      items: cache.blogs.data,
      updatedAt: new Date(cache.blogs.updatedAt).toISOString(),
      cached: true,
      stale: true,
    };
  }

  throw new Error('Unable to fetch Indian legal and tax blog updates right now.');
}
