import express from "express";
import {
  createCategory,
  addFAQ,
  updateFAQ,
  deleteFAQ,
  getAllCategories,
} from "../controllers/faqController.js";

const router = express.Router();

// Admin routes
router.post("/category", createCategory); // Create category
router.post("/category/:categoryId/faq", addFAQ); // Add FAQ to category
router.put("/category/:categoryId/faq/:faqId", updateFAQ); // Update FAQ
router.delete("/category/:categoryId/faq/:faqId", deleteFAQ); // Delete FAQ
router.get("/categories", getAllCategories); // Get all categories with FAQs

export default router;
