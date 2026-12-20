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
const hasFrontendBuild = fs.existsSync(frontendIndexPath);
const frontendIndexTemplate = hasFrontendBuild
  ? fs.readFileSync(frontendIndexPath, "utf8")
  : null;

const SITE_URL = "https://matrixlawoffices.com";
const PUBLIC_PAGE_META = {
  "/": {
    title: "Matrix Law Offices | Indirect Tax, GST & Commercial Litigation Law Firm in Kolkata",
    description:
      "Matrix Law Offices, led by Advocate Sandip Choraria in Kolkata since 1990, provides expert representation in GST, VAT, Service Tax, Customs, Excise, NCLT, Commercial Suits, and Mediation across Kolkata, Mumbai, and Indore.",
  },
  "/about": {
    title: "About Us | Indirect Tax & Commercial Law Practice Since 1990 | Matrix Law Offices",
    description:
      "Led by Advocate Sandip Choraria (former Senior Standing Counsel, CBIC, Calcutta High Court), Matrix Law Offices has practiced indirect taxation and commercial litigation in Kolkata since 1990, with presence across Kolkata, Mumbai, and Indore.",
  },
  "/practice-areas": {
    title: "Practice Areas | GST, Indirect Tax, Customs, NCLT & Commercial Litigation | Matrix Law Offices",
    description:
      "Explore legal services at Matrix Law Offices: GST, VAT, Service Tax, Customs, Central Excise, Direct Tax, IBC & NCLT, Commercial Litigation, Arbitration, and Mediation across Kolkata, Mumbai, and Indore.",
  },
  "/team": {
    title: "Meet Our Legal Team | Advocate Sandip Choraria & Associates | Matrix Law Offices",
    description:
      "Meet Advocate Sandip Choraria and the legal professionals at Matrix Law Offices across Kolkata, Mumbai, and Indore specializing in GST, indirect tax, NCLT, and commercial litigation.",
  },
  "/judgements": {
    title: "Latest Calcutta High Court Judgments | GST, Tax & Commercial Law | Matrix Law Offices",
    description:
      "Live updates on the latest Calcutta High Court judgments covering GST, Indirect Tax, Customs, Excise, Direct Tax, NCLT, and commercial matters.",
  },
  "/blog": {
    title: "Indian Legal & Tax Insights | GST, Customs, NCLT & Direct Tax Blog | Matrix Law Offices",
    description:
      "Live Indian legal and tax articles covering GST, Indirect Tax, Customs, Excise, Direct Tax, Corporate Law, and NCLT from leading Indian legal publications.",
  },
  "/contact": {
    title: "Contact Us | Book a Legal Consultation | Matrix Law Offices",
    description:
      "Contact Matrix Law Offices in Kolkata (Stephen House, 4 B.B.D. Bag, 700001) for GST, indirect tax, NCLT, and commercial litigation counsel. Call +91 98300 22880 or email contact@matrixlawoffices.com.",
  },
  "/terms": {
    title: "Terms of Use | Matrix Law Offices",
    description: "Conditions governing the use of the Matrix Law Offices website.",
  },
  "/privacy": {
    title: "Privacy Policy | Matrix Law Offices",
    description: "How Matrix Law Offices handles information submitted through this website.",
  },
  "/disclaimer": {
    title: "Bar Council Disclaimer | Matrix Law Offices",
    description: "Published in accordance with the rules of the Bar Council of India.",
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

// Serve built React/Vite frontend on the same domain when available
if (hasFrontendBuild) {
  app.use(
    express.static(frontendDistPath, {
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        } else if (filePath.endsWith("robots.txt") || filePath.endsWith("sitemap.xml")) {
          res.setHeader("Cache-Control", "public, max-age=3600");
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  // Express 5-safe SPA fallback with route-aware SEO meta tags & proper 404s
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
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (publicMeta) {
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
