import express from "express";
import {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
} from "../controllers/job.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js"; 

const router = express.Router();

// Public Routes
router.get("/", getAllJobs);       // Get all job listings
router.get("/:id", getJobById);    // Get a single job listing

// Admin Only Routes
router.post("/", adminAuth, createJob);      // Create a new job
router.put("/:id", adminAuth, updateJob);      // Update a job
router.delete("/:id", adminAuth, deleteJob); // Delete a job

export default router;