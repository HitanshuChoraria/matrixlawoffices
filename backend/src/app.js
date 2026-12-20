import express from "express";
import cors from "cors";
import routes from "./routes/index.js";

const app = express();

app.disable("x-powered-by");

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

app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Matrix Law Offices API",
    status: "running",
  });
});

// 404 handler for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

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
