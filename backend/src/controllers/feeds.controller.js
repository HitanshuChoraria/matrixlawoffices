import { getCalcuttaJudgements, getIndiaLegalBlogs } from "../services/feeds.service.js";

export const judgementsController = async (req, res) => {
  const forceRefresh = req.query.refresh === "1" || req.query.refresh === "true";

  try {
    const result = await getCalcuttaJudgements({ forceRefresh });
    return res.status(200).json({
      success: true,
      court: "Calcutta High Court",
      count: result.items.length,
      updatedAt: result.updatedAt,
      cached: result.cached,
      stale: Boolean(result.stale),
      items: result.items,
    });
  } catch (error) {
    console.error("Judgements feed error:", error.message);
    return res.status(503).json({
      success: false,
      message: error.message || "Failed to load Calcutta High Court judgments.",
      items: [],
    });
  }
};

export const blogsController = async (req, res) => {
  const forceRefresh = req.query.refresh === "1" || req.query.refresh === "true";

  try {
    const result = await getIndiaLegalBlogs({ forceRefresh });
    return res.status(200).json({
      success: true,
      count: result.items.length,
      updatedAt: result.updatedAt,
      cached: result.cached,
      stale: Boolean(result.stale),
      items: result.items,
    });
  } catch (error) {
    console.error("Blogs feed error:", error.message);
    return res.status(503).json({
      success: false,
      message: error.message || "Failed to load legal blogs.",
      items: [],
    });
  }
};
