import express from "express";
import upload from "../middlewares/multerMiddleware.js";
import { adminAuth } from "../middlewares/adminAuth.js";
import {
  getAllTempoTravellers,
  getTempoTravellerBySlug,
  createTempoTraveller,
  updateTempoTraveller,
  deleteTempoTraveller,
  getGroupedTempoTravellers,
  uploadTempoTravellersFromSheet
} from "../controllers/tempoTravellerController.js";

const router = express.Router();

// ------------------- PUBLIC ROUTES -------------------
router.get("/grouped", getGroupedTempoTravellers);
router.get("/:slug", getTempoTravellerBySlug);

// ------------------- ADMIN ROUTES -------------------
router.get("/", adminAuth, getAllTempoTravellers);
router.delete("/:id", adminAuth, deleteTempoTraveller);
router.post("/", adminAuth, upload.array("sectionImages"), createTempoTraveller);
router.put("/:id", adminAuth, upload.array("sectionImages"), updateTempoTraveller);
router.post("/upload-sheet", adminAuth, upload.single("tempoTravellersFile"), uploadTempoTravellersFromSheet);

export default router;
