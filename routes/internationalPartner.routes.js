import express from "express";
import { createPartnerApplication, getPartnerApplications } from "../controllers/internationalPartner.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js"; // Assuming you have admin auth middleware

const router = express.Router();

// Public route for anyone to submit an application
router.post("/", createPartnerApplication);

// Admin-only route to view all applications
router.get("/", adminAuth, getPartnerApplications);

export default router;