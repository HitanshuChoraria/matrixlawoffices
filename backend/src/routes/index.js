import { Router } from "express";
import { testController } from "../controllers/test.controller.js";
import { contactController } from "../controllers/contact.controller.js";

const router = Router();

router.get("/test", testController);
router.post("/contact", contactController);

export default router;