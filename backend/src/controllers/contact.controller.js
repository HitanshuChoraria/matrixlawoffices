import { transporter, isMailConfigured } from "../services/mail.service.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);

  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { count: 1, windowStart: now });
    return false;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

// Periodically prune expired rate-limit entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateBuckets.entries()) {
    if (now - entry.windowStart > RATE_WINDOW_MS) {
      rateBuckets.delete(ip);
    }
  }
}, RATE_WINDOW_MS).unref();

export const contactController = async (req, res) => {
  const clientIp = req.ip || req.socket?.remoteAddress || "unknown";

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      message: "Too many inquiries submitted. Please wait a few minutes and try again.",
    });
  }

  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const phone = typeof req.body?.phone === "string" ? req.body.phone.trim() : "";
  const issueType = typeof req.body?.issueType === "string" ? req.body.issueType.trim() : "General Inquiry";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!name || name.length < 2 || name.length > 120) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid full name (2–120 characters).",
    });
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
  }

  if (phone && (phone.length < 7 || phone.length > 25)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid phone number.",
    });
  }

  if (!message || message.length < 10 || message.length > 4000) {
    return res.status(400).json({
      success: false,
      message: "Please describe your legal matter (10–4000 characters).",
    });
  }

  if (!isMailConfigured || !transporter) {
    return res.status(503).json({
      success: false,
      message: "Email service is temporarily unavailable. Please call +91 98300 22880 or email contact@matrixlawoffices.com.",
    });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "N/A");
  const safeIssueType = escapeHtml(issueType.slice(0, 100));
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

  const safeSubjectIssue = issueType.replace(/[\r\n]+/g, " ").slice(0, 100);
  const safeSubjectName = name.replace(/[\r\n]+/g, " ").slice(0, 60);

  try {
    await transporter.sendMail({
      from: `"Matrix Law Offices Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Inquiry (${safeSubjectIssue}) — ${safeSubjectName}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nIssue Type: ${issueType}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
          <h2 style="color: #0A192F; border-bottom: 2px solid #C5A059; padding-bottom: 8px;">New Contact Request</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Issue Type:</strong> ${safeIssueType}</p>
          <p><strong>Message:</strong><br/>${safeMessage}</p>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Your message has been received. Our team will contact you shortly.",
    });
  } catch (error) {
    console.error("Email error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to send message right now. Please try again or call +91 98300 22880.",
    });
  }
};
