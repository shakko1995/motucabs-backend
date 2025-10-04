import express from "express";
import {
    createNewsArticle,
    getAllNews,
    getNewsById,
    updateNewsArticle,
    deleteNewsArticle
} from "../controllers/news.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js"; 

const router = express.Router();

// Public Routes
router.get("/", getAllNews);       // Get all news articles

// Admin Only Routes
router.post("/", adminAuth, createNewsArticle);      // Create a new article
router.get("/:id", adminAuth, getNewsById);       // Get a single article for editing
router.put("/:id", adminAuth, updateNewsArticle);      // Update an article
router.delete("/:id", adminAuth, deleteNewsArticle); // Delete an article

export default router;