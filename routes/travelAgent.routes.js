import express from "express";
import { createTravelAgentApplication, getTravelAgentApplications } from "../controllers/travelAgent.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js"; // Assuming you have admin auth middleware

const router = express.Router();

// Public route for anyone to submit an application
router.post("/", createTravelAgentApplication);

// Admin-only route to view all applications
router.get("/", adminAuth, getTravelAgentApplications);

export default router;