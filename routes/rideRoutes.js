// routes/rideRoutes.js
import express from "express";
import {
  createAirportRide,
  createOutstationRide,
  createDayTripRide,
  getAllRides,
  getRideById
} from "../controllers/rideController.js";

const router = express.Router();

// Airport
router.post("/airport", createAirportRide);

// Outstation
router.post("/outstation", createOutstationRide);

// Day Trip
router.post("/daytrip", createDayTripRide);

// Get All
router.get("/", getAllRides);

// Get by ID
router.get("/:id", getRideById);

export default router;
