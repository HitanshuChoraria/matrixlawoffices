import { getCalcuttaJudgements, getIndiaLegalBlogs } from "../services/feeds.service.js";

const SERVER_INFO = {
  name: "com.matrixlawoffices/website",
  title: "Matrix Law Offices",
  version: "1.0.0",
};

const PROTOCOL_VERSION = "2025-06-18";

const FIRM_INFO = {
  name: "Matrix Law Offices",
  founded: 1990,
  proprietor: "Advocate Sandip Choraria",
  barEnrollment: "Bar Council of West Bengal (2002)",
  education: "University of Calcutta",
  publicAppointment:
    "Former Senior Standing Counsel for the Ministry of Finance (CBIC), Calcutta High Court (appointed December 7, 2020)",
  affiliations: ["AIFTP", "DTPA", "CTBA", "TPF"],
  address: "Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49, Kolkata – 700001, West Bengal, India",
  presence: ["Kolkata", "Mumbai", "Indore"],
  phone: "+91 97480 22880",
  email: "contact@matrixlawoffices.com",
  hours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
  website: "https://matrixlawoffices.com/",
  verifiedProfiles: [
    "https://www.tpf.org.in/profile/16500162705446",
    "https://www.aiftponline.org/assets/pdf/aiftp-election-2026-2027/validPDF/Sandip_Choraria.pdf",
  ],
};

const PRACTICE_AREAS = [
  { name: "GST & Indirect Tax Law", summary: "GST compliance, VAT, service tax, central excise, refunds, and appeals." },
  { name: "Customs Law", summary: "Import/export duty, tariff classification, valuation disputes, drawback claims, and CESTAT representation." },
  { name: "Direct Tax", summary: "Corporate tax, transfer pricing, income tax planning, search & seizure, and litigation." },
  { name: "Insolvency and Bankruptcy Code (IBC)", summary: "CIRP, liquidation, debt recovery, and representation before NCLT and NCLAT." },
  { name: "Commercial and Corporate Law", summary: "M&A advisory, joint ventures, corporate governance, and commercial contracts." },
  { name: "Arbitration & Mediation", summary: "Domestic and international arbitration, mediation, conciliation, and enforcement." },
  { name: "Real Estate & Property Law", summary: "Title search, due diligence, RERA compliance, conveyancing, and property disputes." },
  { name: "Contract Drafting & Vetting", summary: "NDAs, service agreements, employment contracts, licensing, and risk assessment." },
  { name: "Banking & Finance", summary: "Project finance, SARFAESI matters, debt restructuring, and RBI regulatory compliance." },
];

const TOOLS = [
  {
    name: "get_firm_info",
    description:
      "Get verified contact details, address, office hours, founder credentials, and regional presence for Matrix Law Offices (Kolkata).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_practice_areas",
    description:
      "List the legal practice areas handled by Matrix Law Offices across Kolkata, Mumbai, and Indore.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_calcutta_judgements",
    description:
      "Fetch live Calcutta High Court judgments covering GST, customs, excise, direct tax, NCLT, and commercial law.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Maximum number of judgments to return (1–18).",
        },
      },
    },
  },
  {
    name: "get_legal_blogs",
    description:
      "Fetch live Indian legal and tax blog articles covering GST, customs, excise, direct tax, corporate law, and NCLT.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Maximum number of articles to return (1–16).",
        },
      },
    },
  },
];

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

export const mcpGetController = (_req, res) => {
  return res.status(200).json({
    serverInfo: SERVER_INFO,
    protocolVersion: PROTOCOL_VERSION,
    transport: {
      type: "streamable-http",
      endpoint: "https://matrixlawoffices.com/api/mcp",
    },
    capabilities: {
      tools: { listChanged: false },
    },
    endpoint: "https://matrixlawoffices.com/api/mcp",
    serverCard: "https://matrixlawoffices.com/.well-known/mcp/server-card.json",
    tools: TOOLS,
  });
};

export const mcpPostController = async (req, res) => {
  const { jsonrpc, id, method, params } = req.body || {};

  if (jsonrpc !== "2.0" || typeof method !== "string") {
    return res.status(400).json(jsonRpcError(id, -32600, "Invalid JSON-RPC 2.0 request."));
  }

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return res.status(202).end();
  }

  if (method === "initialize") {
    return res.status(200).json(
      jsonRpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {
          tools: {},
        },
        serverInfo: SERVER_INFO,
      })
    );
  }

  if (method === "ping") {
    return res.status(200).json(jsonRpcResult(id, {}));
  }

  if (method === "tools/list") {
    return res.status(200).json(jsonRpcResult(id, { tools: TOOLS }));
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};

    try {
      if (toolName === "get_firm_info") {
        return res.status(200).json(
          jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(FIRM_INFO, null, 2) }],
          })
        );
      }

      if (toolName === "get_practice_areas") {
        return res.status(200).json(
          jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(PRACTICE_AREAS, null, 2) }],
          })
        );
      }

      if (toolName === "get_calcutta_judgements") {
        const limit = Math.max(1, Math.min(18, Number(args.limit) || 10));
        const result = await getCalcuttaJudgements();
        return res.status(200).json(
          jsonRpcResult(id, {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  {
                    court: "Calcutta High Court",
                    updatedAt: result.updatedAt,
                    items: result.items.slice(0, limit),
                  },
                  null,
                  2
                ),
              },
            ],
          })
        );
      }

      if (toolName === "get_legal_blogs") {
        const limit = Math.max(1, Math.min(16, Number(args.limit) || 10));
        const result = await getIndiaLegalBlogs();
        return res.status(200).json(
          jsonRpcResult(id, {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  {
                    updatedAt: result.updatedAt,
                    items: result.items.slice(0, limit),
                  },
                  null,
                  2
                ),
              },
            ],
          })
        );
      }

      return res.status(200).json(jsonRpcError(id, -32602, `Unknown tool: ${toolName}`));
    } catch (error) {
      return res.status(200).json(
        jsonRpcResult(id, {
          isError: true,
          content: [{ type: "text", text: error.message || "Tool execution failed." }],
        })
      );
    }
  }

  return res.status(200).json(jsonRpcError(id, -32601, `Method not found: ${method}`));
};
