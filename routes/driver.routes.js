import express from "express";
import { createDriverApplication, getDriverApplications } from "../controllers/driver.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js"; // Assuming you have admin auth middleware

const router = express.Router();

// Public route for anyone to submit an application
router.post("/", createDriverApplication);

// Admin-only route to view all applications
router.get("/", adminAuth, getDriverApplications);

export default router;