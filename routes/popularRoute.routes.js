//  SiteMap Popular Routes

import express from "express";
import {
  getAllPopularRoutes,
  getPopularRouteBySlug,
  createPopularRoute,
  updatePopularRoute,
  deletePopularRoute,
} from "../controllers/popularRoute.controller.js";

const router = express.Router();

router.get("/", getAllPopularRoutes);
router.get("/:slug", getPopularRouteBySlug);
router.post("/", createPopularRoute);
router.put("/:id", updatePopularRoute);
router.delete("/:id", deletePopularRoute);

export default router;
