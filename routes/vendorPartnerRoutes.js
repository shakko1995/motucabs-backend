import express from "express";
import upload from "../middlewares/multerMiddleware.js";
import { adminAuth } from "../middlewares/adminAuth.js";

import {
  getAllVendorPartners,
  getVendorPartnerBySlug,
  createVendorPartner,
  updateVendorPartner,
  deleteVendorPartner,
  getGroupedVendorPartners,
  uploadVendorPartnersFromSheet
} from "../controllers/vendorPartnerController.js";

const router = express.Router();


// ------------------- PUBLIC ROUTES -------------------

// ✅ Get grouped list (for sitemap)
router.get("/grouped", getGroupedVendorPartners);

// ✅ Get single vendor-partner page by slug
router.get("/:slug", getVendorPartnerBySlug);


// ------------------- ADMIN ROUTES -------------------

// ✅ List all vendor partners (admin)
router.get("/", adminAuth, getAllVendorPartners);

// ✅ Delete vendor partner by ID
router.delete("/:id", adminAuth, deleteVendorPartner);

// ✅ Create vendor partner manually
router.post("/", adminAuth, upload.array("sectionImages"), createVendorPartner);

// ✅ Update vendor partner manually
router.put("/:id", adminAuth, upload.array("sectionImages"), updateVendorPartner);

// ✅ Bulk upload via Excel (.xlsx)
router.post(
  "/upload-sheet",
  adminAuth,
  upload.single("vendorPartnersFile"),
  uploadVendorPartnersFromSheet
);

export default router;
