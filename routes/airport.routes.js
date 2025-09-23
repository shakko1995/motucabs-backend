import express from "express";
import { getAirports, getAirportBySlug } from "../controllers/airport.controller.js";

const router = express.Router();

router.get("/", getAirports);        // GET /api/airports
router.get("/:slug", getAirportBySlug); // GET /api/airports/:slug

export default router;

