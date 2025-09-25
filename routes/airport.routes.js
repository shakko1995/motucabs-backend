// import express from "express";
// import { getAirports, getAirportBySlug } from "../controllers/airport.controller.js";

// const router = express.Router();

// router.get("/", getAirports);        // GET /api/airports
// router.get("/:slug", getAirportBySlug); // GET /api/airports/:slug

// export default router;


import express from "express";
import {
  getAirports,
  getAirportBySlug,
  createAirport,
  updateAirport,
  deleteAirport,
} from "../controllers/airport.controller.js";

const router = express.Router();

// ✅ List all airports (basic info only)
router.get("/", getAirports);

// ✅ Get airport detail by slug (for frontend pages)
router.get("/:slug", getAirportBySlug);

// ✅ Create new airport
router.post("/", createAirport);

// ✅ Update airport by ID
router.put("/:id", updateAirport);

// ✅ Delete airport by ID
router.delete("/:id", deleteAirport);

export default router;

