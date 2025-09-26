
import express from "express";
import {
  createAdminPage,
  getAllPages,
  getPageBySlug,
  updateAdminPage,
  deleteAdminPage,
} from "../controllers/adminPage.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { adminAuth } from "../middlewares/adminAuth.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

/**
 * ✅ Create New Page (Admin Only)
 */
router.post(
  "/",
  authMiddleware,
  adminAuth,
  upload.fields([
    { name: "bannerImage", maxCount: 1 },
    { name: "sectionImages" }, // Multiple section images allowed
  ]),
  createAdminPage
);

/**
 * ✅ Update Page by ID (Admin Only)
 */
router.put(
  "/:id",
  authMiddleware,
  adminAuth,
  upload.fields([
    { name: "bannerImage", maxCount: 1 },
    { name: "sectionImages" },
  ]),
  updateAdminPage
);

/**
 * ✅ Get All Pages (Admin Only)
 */
router.get("/", authMiddleware, adminAuth, getAllPages);

/**
 * ✅ Delete Page (Admin Only)
 */
router.delete("/:id", authMiddleware, adminAuth, deleteAdminPage);

/**
 * ✅ Public Route (Frontend) — Get Page by Slug
 * 
 */
router.get("/:slug", getPageBySlug);

export default router;

