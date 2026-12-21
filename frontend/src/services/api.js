function isLocalHostname(hostname = "") {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1" || hostname === "[::1]";
}

function resolveApiBaseUrl() {
  const raw = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");
  if (!raw) return "";

  if (typeof window !== "undefined") {
    try {
      const parsed = new URL(raw, window.location.origin);
      // Never let a localhost API URL baked into a build break a live production site
      if (isLocalHostname(parsed.hostname) && !isLocalHostname(window.location.hostname)) {
        return "";
      }
    } catch {
      return "";
    }
  }

  return raw;
}

const API_BASE_URL = resolveApiBaseUrl();
const REQUEST_TIMEOUT_MS = 15000;

async function request(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
    });

    const contentType = res.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    const payload = isJson ? await res.json() : null;

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: payload?.message || `Request failed with status ${res.status}.`,
        ...(payload && typeof payload === "object" ? payload : {}),
      };
    }

    if (payload !== null) {
      return payload;
    }

    return { success: true };
  } catch (err) {
    if (err.name === "AbortError") {
      return {
        success: false,
        message: "Request timed out. Please check your connection and try again.",
      };
    }
    return {
      success: false,
      message: "Unable to reach the server. Please try again shortly.",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export const api = {
  get: (endpoint) => request(endpoint),

  post: (endpoint, body) =>
    request(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),
};
