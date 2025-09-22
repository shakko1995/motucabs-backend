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
import upload from "../middlewares/upload.middleware.js"; // Cloudinary upload middleware

const router = express.Router();

// Admin Routes
// Banner Image + Sections Images dono handle karne ke liye
router.post(
  "/",
  authMiddleware,
  adminAuth,
  upload.fields([
    { name: "bannerImage", maxCount: 1 },
    { name: "sectionImages" }
  ]),
  createAdminPage // ✅ updated version of createAdminPage
);

// ✅ updateAdminPage route remains unchanged
router.put(
  "/:id",
  authMiddleware,
  adminAuth,
  upload.fields([
    { name: "bannerImage", maxCount: 1 },
    { name: "sectionImages" }
  ]),
  updateAdminPage
);

// Get All Pages (Admin View)
router.get("/", authMiddleware, adminAuth, getAllPages);

// Delete Page
router.delete("/:id", authMiddleware, adminAuth, deleteAdminPage);

// Public Route (Frontend use)
router.get("/:slug", getPageBySlug);

export default router;
