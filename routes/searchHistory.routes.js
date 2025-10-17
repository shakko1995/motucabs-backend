// routes/searchHistory.routes.js
import express from "express";
import { saveSearchHistory, getSearchHistory } from "../controllers/searchHistory.controller.js";
import  authMiddleware  from "../middlewares/auth.middleware.js"; 
import { adminAuth } from "../middlewares/adminAuth.js";
import optionalAuth from "../middlewares/optionalAuth.middleware.js";

const router = express.Router();

router.post("/", optionalAuth, saveSearchHistory); 
router.get("/", authMiddleware, adminAuth, getSearchHistory); 

export default router;
