import express from "express";
import upload from "../middlewares/multerMiddleware.js";
import { adminAuth } from "../middlewares/adminAuth.js";

import {
  getAllCarAttachments,
  getCarAttachmentBySlug,
  createCarAttachment,
  updateCarAttachment,
  deleteCarAttachment,
  getGroupedCarAttachments,
  uploadCarAttachmentsFromSheet
} from "../controllers/carAttachmentController.js";

const router = express.Router();


// ------------------- PUBLIC ROUTES -------------------

// ✅ Get grouped list (for sitemap)
router.get("/grouped", getGroupedCarAttachments);

// ✅ Get single car-attachment page by slug
router.get("/:slug", getCarAttachmentBySlug);


// ------------------- ADMIN ROUTES -------------------

// ✅ List all car attachments (admin)
router.get("/", adminAuth, getAllCarAttachments);

// ✅ Delete car attachment by ID
router.delete("/:id", adminAuth, deleteCarAttachment);

// ✅ Create car attachment manually
router.post("/", adminAuth, upload.array("sectionImages"), createCarAttachment);

// ✅ Update car attachment manually
router.put("/:id", adminAuth, upload.array("sectionImages"), updateCarAttachment);

// ✅ Bulk upload via Excel (.xlsx)
router.post(
  "/upload-sheet",
  adminAuth,
  upload.single("carAttachmentsFile"),
  uploadCarAttachmentsFromSheet
);

export default router;
