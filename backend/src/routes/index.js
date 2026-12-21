import { Router } from "express";
import { testController } from "../controllers/test.controller.js";
import { contactController } from "../controllers/contact.controller.js";
import { judgementsController, blogsController } from "../controllers/feeds.controller.js";
import { mcpGetController, mcpPostController } from "../controllers/mcp.controller.js";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
router.get("/test", testController);
router.post("/contact", contactController);
router.get("/judgements", judgementsController);
router.get("/blogs", blogsController);
router.get("/mcp", mcpGetController);
router.post("/mcp", mcpPostController);

export default router;
