import express from "express";
import upload from "../middlewares/multerMiddleware.js";
import { adminAuth } from "../middlewares/adminAuth.js";
import {
  getAllTempoTravellerRoutes,
  getTempoTravellerRouteBySlug,
  createTempoTravellerRoute,
  updateTempoTravellerRoute,
  deleteTempoTravellerRoute,
  getGroupedTempoTravellerRoutes,
  uploadTempoTravellerRoutesFromSheet
} from "../controllers/tempoTravellerRouteController.js";

const router = express.Router();

// --- PUBLIC ---
router.get("/grouped", getGroupedTempoTravellerRoutes);
router.get("/:slug", getTempoTravellerRouteBySlug);

// --- ADMIN ---
router.get("/", adminAuth, getAllTempoTravellerRoutes);
router.delete("/:id", adminAuth, deleteTempoTravellerRoute);
router.post("/", adminAuth, upload.array("sectionImages"), createTempoTravellerRoute);
router.put("/:id", adminAuth, upload.array("sectionImages"), updateTempoTravellerRoute);

// Excel upload
router.post("/upload-sheet", adminAuth, upload.single("routesFile"), uploadTempoTravellerRoutesFromSheet);

export default router;
