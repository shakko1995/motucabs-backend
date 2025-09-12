import express from "express";
import {
  registerAdmin,
  loginAdmin,
  getAllUsers,
  getAllReviews,
  logoutAdmin
  
} from "../controllers/admin.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin); 

// Protected Routes
router.get("/users", adminAuth, getAllUsers);
router.get("/reviews", adminAuth, getAllReviews);


export default router;
