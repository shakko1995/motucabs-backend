import express from "express";
import upload from "../middlewares/multerMiddleware.js";
import { adminAuth } from "../middlewares/adminAuth.js";

import {
  getAllDriverPartners,
  getDriverPartnerBySlug,
  createDriverPartner,
  updateDriverPartner,
  deleteDriverPartner,
  getGroupedDriverPartners,
  uploadDriverPartnersFromSheet
} from "../controllers/driverPartnerController.js";

const router = express.Router();


// ------------------- PUBLIC ROUTES -------------------

// ✅ Get grouped list of all driver-partner cities (for sitemap or frontend)
router.get("/grouped", getGroupedDriverPartners);

// ✅ Get single driver-partner page by slug (e.g. driver-partner/delhi)
router.get("/:slug", getDriverPartnerBySlug);


// ------------------- ADMIN ROUTES -------------------

// ✅ Get all driver partners (admin dashboard)
router.get("/", adminAuth, getAllDriverPartners);

// ✅ Delete a driver partner by ID
router.delete("/:id", adminAuth, deleteDriverPartner);

// ✅ Create a driver partner manually
router.post("/", adminAuth, upload.array("sectionImages"), createDriverPartner);

// ✅ Update a driver partner manually
router.put("/:id", adminAuth, upload.array("sectionImages"), updateDriverPartner);

// ✅ Bulk upload driver-partner cities via Excel (.xlsx)
router.post(
  "/upload-sheet",
  adminAuth,
  upload.single("driverPartnersFile"),
  uploadDriverPartnersFromSheet
);

export default router;
