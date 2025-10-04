import express from "express";
import multer from "multer";
import { createApplication, getAllApplications } from "../controllers/application.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";

const router = express.Router();

// Configure multer for file storage
const upload = multer({ dest: 'uploads/resumes/' }); // Make sure you have an 'uploads/resumes' folder

// Public route for submitting an application
// 'resume' must match the name used in the FormData on the frontend
router.post("/", upload.single('resume'), createApplication);

// Admin-only route to view all applications
router.get("/", adminAuth, getAllApplications);

export default router;