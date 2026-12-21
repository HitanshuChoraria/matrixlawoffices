import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import routes from "./routes/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDistPath = path.resolve(__dirname, "../../frontend/dist");
const frontendIndexPath = path.join(frontendDistPath, "index.html");
const mcpCardPath = path.join(frontendDistPath, ".well-known", "mcp", "server-card.json");
const hasFrontendBuild = fs.existsSync(frontendIndexPath);
const frontendIndexTemplate = hasFrontendBuild
  ? fs.readFileSync(frontendIndexPath, "utf8")
  : null;

const SITE_URL = "https://matrixlawoffices.com";
const CONTENT_SIGNAL_VALUE = "search=yes, ai-input=yes, ai-train=yes";
const AGENT_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
  '</robots.txt>; rel="alternate"; type="text/plain"',
].join(", ");

const PUBLIC_PAGE_META = {
  "/": {
    title: "Matrix Law Offices | Indirect Tax, GST & Commercial Litigation Law Firm in Kolkata",
    description:
      "Matrix Law Offices, led by Advocate Sandip Choraria in Kolkata since 1990, provides expert representation in GST, VAT, Service Tax, Customs, Excise, NCLT, Commercial Suits, and Mediation across Kolkata, Mumbai, and Indore.",
    markdown: `# Matrix Law Offices

> Kolkata-based legal practice founded in 1990 and led by Advocate Sandip Choraria, focusing on indirect taxation (GST, VAT, Service Tax, Customs, Central Excise), Direct Tax, Company Law (NCLT), IBC, commercial litigation, arbitration, and mediation.

- **Office:** Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49, Kolkata – 700001, West Bengal, India
- **Presence:** Kolkata · Mumbai · Indore
- **Phone:** +91 97480 22880
- **Email:** contact@matrixlawoffices.com
- **Hours:** Mon – Sat: 10:00 AM – 7:00 PM IST

## Explore

- [About Us](${SITE_URL}/about)
- [Practice Areas](${SITE_URL}/practice-areas)
- [Our Team](${SITE_URL}/team)
- [Judgements](${SITE_URL}/judgements)
- [Blog](${SITE_URL}/blog)
- [Contact Us](${SITE_URL}/contact)
- [Privacy Policy](${SITE_URL}/privacy)
- [Terms of Use](${SITE_URL}/terms)
- [Bar Council Disclaimer](${SITE_URL}/disclaimer)
- [Full LLM Guide](${SITE_URL}/llms.txt)
`,
  },
  "/about": {
    title: "About Us | Indirect Tax & Commercial Law Practice Since 1990 | Matrix Law Offices",
    description:
      "Led by Advocate Sandip Choraria (former Senior Standing Counsel, CBIC, Calcutta High Court), Matrix Law Offices has practiced indirect taxation and commercial litigation in Kolkata since 1990, with presence across Kolkata, Mumbai, and Indore.",
    markdown: `# About Matrix Law Offices

Founded in 1990 in Kolkata and led by **Advocate Sandip Choraria**, Matrix Law Offices focuses primarily on indirect taxation and commercial litigation across GST, VAT, service tax, customs, central excise, company law (NCLT), commercial suits, and mediations.

## Credentials & Standing

- **Bar Enrollment:** Bar Council of West Bengal (2002) · Practicing since 1990
- **Public Appointment:** Former Senior Standing Counsel, Ministry of Finance (CBIC), Calcutta High Court (appointed December 7, 2020)
- **Education:** University of Calcutta
- **Affiliations:** AIFTP, DTPA, CTBA, Terapanth Professional Forum (TPF)
- **Reach:** Offices & associates across Kolkata, Mumbai, and Indore

## Links

- [Practice Areas](${SITE_URL}/practice-areas) | [Our Team](${SITE_URL}/team) | [Contact Us](${SITE_URL}/contact)
`,
  },
  "/practice-areas": {
    title: "Practice Areas | GST, Indirect Tax, Customs, NCLT & Commercial Litigation | Matrix Law Offices",
    description:
      "Explore legal services at Matrix Law Offices: GST, VAT, Service Tax, Customs, Central Excise, Direct Tax, IBC & NCLT, Commercial Litigation, Arbitration, and Mediation across Kolkata, Mumbai, and Indore.",
    markdown: `# Practice Areas — Matrix Law Offices

1. **GST & Indirect Tax Law** — GST compliance, VAT, Service Tax, Central Excise, refunds, and appellate litigation.
2. **Customs Law** — Import/export duty, classification, valuation disputes, drawback claims, and CESTAT representation.
3. **Direct Tax** — Corporate tax, transfer pricing, income tax planning, search & seizure, and litigation.
4. **Insolvency and Bankruptcy Code (IBC)** — CIRP, liquidation, debt recovery, and NCLT/NCLAT representation.
5. **Commercial and Corporate Law** — M&A advisory, joint ventures, corporate governance, and commercial contracts.
6. **Arbitration & Mediation** — Domestic and international arbitration, mediation, conciliation, and enforcement.
7. **Real Estate & Property Law** — Title search, due diligence, RERA compliance, conveyancing, and property disputes.
8. **Contract Drafting & Vetting** — NDAs, service agreements, employment contracts, licensing, and risk assessment.
9. **Banking & Finance** — Project finance, SARFAESI matters, debt restructuring, and RBI regulatory compliance.

Contact: +91 97480 22880 | contact@matrixlawoffices.com | [Book Consultation](${SITE_URL}/contact)
`,
  },
  "/team": {
    title: "Meet Our Legal Team | Advocate Sandip Choraria & Associates | Matrix Law Offices",
    description:
      "Meet Advocate Sandip Choraria and the legal professionals at Matrix Law Offices across Kolkata, Mumbai, and Indore specializing in GST, indirect tax, NCLT, and commercial litigation.",
    markdown: `# Meet Our Team — Matrix Law Offices

## Proprietor

- **Adv. Sandip Choraria** — Indirect Tax (GST, Customs, Excise) & Commercial Litigation; 35+ years experience (since 1990). Bar Council of West Bengal (2002). Former Senior Standing Counsel, Ministry of Finance (CBIC), Calcutta High Court. Email: contact@matrixlawoffices.com.

## Core Leadership

- **CA Payel Agarwal**
- **Adv. Sukalpa Seal**
- **Adv. Rajkumar Banerjee**
- **CA Chirag Thoria**

Supported by **21+ additional associates** across Kolkata, Mumbai, and Indore.

- Careers: careers@matrixlawoffices.com | [Contact Us](${SITE_URL}/contact)
`,
  },
  "/judgements": {
    title: "Latest Calcutta High Court Judgments | GST, Tax & Commercial Law | Matrix Law Offices",
    description:
      "Live updates on the latest Calcutta High Court judgments covering GST, Indirect Tax, Customs, Excise, Direct Tax, NCLT, and commercial matters.",
    markdown: `# Calcutta High Court Judgments — Matrix Law Offices

Live tracking of recent rulings and orders from the Calcutta High Court across GST, Customs, Excise, Direct Tax, NCLT, and commercial matters.

- Live JSON endpoint: \`GET ${SITE_URL}/api/judgements\`
- Web view: ${SITE_URL}/judgements
`,
  },
  "/blog": {
    title: "Indian Legal & Tax Insights | GST, Customs, NCLT & Direct Tax Blog | Matrix Law Offices",
    description:
      "Live Indian legal and tax articles covering GST, Indirect Tax, Customs, Excise, Direct Tax, Corporate Law, and NCLT from leading Indian legal publications.",
    markdown: `# Indian Legal & Tax Blog — Matrix Law Offices

Real-time tax, GST, customs, NCLT, and corporate law insights from leading Indian legal publications.

- Live JSON endpoint: \`GET ${SITE_URL}/api/blogs\`
- Web view: ${SITE_URL}/blog
`,
  },
  "/contact": {
    title: "Contact Us | Book a Legal Consultation | Matrix Law Offices",
    description:
      "Contact Matrix Law Offices in Kolkata (Stephen House, 4 B.B.D. Bag, 700001) for GST, indirect tax, NCLT, and commercial litigation counsel. Call +91 97480 22880 or email contact@matrixlawoffices.com.",
    markdown: `# Contact Matrix Law Offices

- **Address:** Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49, Kolkata – 700001, West Bengal, India
- **Presence:** Kolkata · Mumbai · Indore
- **Phone:** +91 97480 22880
- **Email:** contact@matrixlawoffices.com
- **Office Hours:** Monday – Saturday, 10:00 AM – 7:00 PM IST
- **Maps:** https://www.google.com/maps/search/?api=1&query=Stephen+House,+4+B.B.D.+Bag,+Kolkata+700001
`,
  },
  "/terms": {
    title: "Terms of Use | Matrix Law Offices",
    description: "Conditions governing the use of the Matrix Law Offices website.",
    markdown: `# Terms of Use — Matrix Law Offices

Content on this website is provided solely for general informational purposes and does not constitute legal advice or create an attorney-client relationship. Governed by the laws of India, subject to the jurisdiction of competent courts in Kolkata, West Bengal.
`,
  },
  "/privacy": {
    title: "Privacy Policy | Matrix Law Offices",
    description: "How Matrix Law Offices handles information submitted through this website.",
    markdown: `# Privacy Policy — Matrix Law Offices

Contact form submissions are used solely to review inquiries and respond to consultation requests. We do not sell or rent personal information. Privacy requests: contact@matrixlawoffices.com.
`,
  },
  "/disclaimer": {
    title: "Bar Council Disclaimer | Matrix Law Offices",
    description: "Published in accordance with the rules of the Bar Council of India.",
    markdown: `# Bar Council Disclaimer — Matrix Law Offices

Published in accordance with the rules of the Bar Council of India. This website does not constitute solicitation, invitation, or advertisement of legal services, and viewing it does not establish an attorney-client relationship.
`,
  },
};

const NOINDEX_PREFIXES = [
  "/employee",
  "/client",
  "/employee-login",
  "/client-login",
  "/signup",
  "/forgot-password",
];

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function parseAcceptQuality(acceptHeader, mimeType) {
  if (!acceptHeader) return 0;
  const parts = acceptHeader.toLowerCase().split(",");
  for (const part of parts) {
    const [type, ...params] = part.trim().split(";");
    if (type.trim() === mimeType) {
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1;
      return Number.isNaN(q) ? 1 : q;
    }
  }
  return 0;
}

function prefersMarkdown(acceptHeader = "") {
  if (!acceptHeader) return false;
  const mdQ = parseAcceptQuality(acceptHeader, "text/markdown");
  if (mdQ <= 0) return false;
  const htmlQ = parseAcceptQuality(acceptHeader, "text/html");
  return mdQ >= htmlQ;
}

const renderSeoHtml = (template, { title, description, canonicalUrl, noindex }) => {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeUrl = escapeHtml(canonicalUrl);
  const robotsValue = noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robotsValue}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  if (noindex) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, "");
  } else {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeUrl}" />`
    );
  }

  return html;
};

const app = express();

app.disable("x-powered-by");

// Canonicalize www -> apex domain to prevent duplicate indexing
app.use((req, res, next) => {
  if (req.hostname === "www.matrixlawoffices.com") {
    return res.redirect(301, `${SITE_URL}${req.originalUrl}`);
  }
  return next();
});

// Basic security headers (zero extra dependencies)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// Configurable CORS: supports CORS_ORIGINS comma-separated list in production,
// allows local dev origins by default
const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(",").map((o) => o.trim()).filter(Boolean)
  : null;

app.use(
  cors({
    origin: allowedOrigins
      ? (origin, callback) => {
          if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
          }
          return callback(new Error("Origin not allowed by CORS"));
        }
      : true,
    credentials: true,
  })
);

// Limit body size to mitigate abuse
app.use(express.json({ limit: "100kb" }));

// Handle malformed JSON payloads cleanly
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload.",
    });
  }
  return next(err);
});

// API routes
app.use("/api", routes);

// 404 handler for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

// Explicitly serve MCP Server Card (Express sendFile/static ignore dotfiles by default)
if (fs.existsSync(mcpCardPath)) {
  const mcpCardContent = fs.readFileSync(mcpCardPath, "utf8");
  const serveMcpCard = (_req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Signal", CONTENT_SIGNAL_VALUE);
    return res.status(200).send(mcpCardContent);
  };
  app.get("/.well-known/mcp/server-card.json", serveMcpCard);
  app.get("/.well-known/mcp.json", serveMcpCard);
}

// Serve built React/Vite frontend on the same domain when available
if (hasFrontendBuild) {
  app.use(
    express.static(frontendDistPath, {
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        } else if (
          filePath.endsWith("robots.txt") ||
          filePath.endsWith("sitemap.xml") ||
          filePath.endsWith("llms.txt") ||
          filePath.endsWith("llms-full.txt")
        ) {
          res.setHeader("Cache-Control", "public, max-age=3600");
          res.setHeader("Content-Signal", CONTENT_SIGNAL_VALUE);
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  // Express 5-safe SPA fallback with route-aware SEO meta tags, Markdown negotiation & proper 404s
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) {
      return next();
    }

    // Return real 404 for missing static assets instead of serving index.html (soft 404)
    if (/\.[a-z0-9]{1,8}$/i.test(req.path)) {
      return res.status(404).type("text/plain").send("Not Found");
    }

    const normalizedPath = req.path.replace(/\/+$/, "") || "/";
    const publicMeta = PUBLIC_PAGE_META[normalizedPath];
    const isNoindexRoute = NOINDEX_PREFIXES.some(
      (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
    );

    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Vary", "Accept");

    if (publicMeta) {
      res.setHeader("Link", AGENT_LINK_HEADER);
      res.setHeader("Content-Signal", CONTENT_SIGNAL_VALUE);

      // Serve clean Markdown when requested by AI agents (Accept: text/markdown)
      if (prefersMarkdown(req.headers.accept)) {
        res.setHeader("Content-Type", "text/markdown; charset=utf-8");
        return res.status(200).send(publicMeta.markdown.trim() + "\n");
      }

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      const canonicalUrl =
        normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
      return res.send(
        renderSeoHtml(frontendIndexTemplate, {
          title: publicMeta.title,
          description: publicMeta.description,
          canonicalUrl,
          noindex: false,
        })
      );
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (isNoindexRoute) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      return res.send(
        renderSeoHtml(frontendIndexTemplate, {
          title: "Portal | Matrix Law Offices",
          description: "Private portal page for Matrix Law Offices.",
          canonicalUrl: `${SITE_URL}${normalizedPath}`,
          noindex: true,
        })
      );
    }

    // Unknown route -> let React render NotFound UI, with true HTTP 404 status
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    return res.status(404).send(
      renderSeoHtml(frontendIndexTemplate, {
        title: "Page Not Found | Matrix Law Offices",
        description: "The page you are looking for could not be found on Matrix Law Offices.",
        canonicalUrl: `${SITE_URL}${normalizedPath}`,
        noindex: true,
      })
    );
  });
} else {
  app.get("/", (req, res) => {
    res.json({
      success: true,
      service: "Matrix Law Offices API",
      status: "running",
    });
  });
}

// Global error handler — never expose internal stack traces
app.use((err, req, res, _next) => {
  console.error("Unhandled server error:", err.message);
  const status = err.status || (err.message === "Origin not allowed by CORS" ? 403 : 500);
  res.status(status).json({
    success: false,
    message: status === 403 ? "Request origin not allowed." : "Internal server error. Please try again later.",
  });
});

export default app;
