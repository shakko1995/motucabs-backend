import express from "express";
import multer from "multer";
import {
  getAirports,
  getAirportBySlug,
  createAirport,
  updateAirport,
  deleteAirport,
} from "../controllers/airport.controller.js";

const router = express.Router();

// Multer setup for handling multiple section images dynamically
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Temporary folder
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ List all airports (basic info only)
router.get("/", getAirports);

// ✅ Get airport detail by slug (for frontend pages)
router.get("/:slug", getAirportBySlug);

// ✅ Create new airport with section images
router.post("/", upload.fields([]), createAirport);

// ✅ Update airport by ID with section images
router.put("/:id", upload.fields([]), updateAirport);

// ✅ Delete airport by ID
router.delete("/:id", deleteAirport);

export default router;


