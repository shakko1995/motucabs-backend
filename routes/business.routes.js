import express from "express";
import { createBusiness, getBusinesses } from "../controllers/business.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js"; // Assuming you have admin auth middleware

const router = express.Router();

router.post("/", createBusiness);
router.get("/", adminAuth, getBusinesses);

export default router;
