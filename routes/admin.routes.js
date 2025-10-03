import express from "express";
import {
  registerAdmin,
  loginAdmin,
  getAllUsers,
  getAllReviews,
  logoutAdmin,
  getAllBookings,
  getBookingByIdAdmin,
  updateBookingStatusAdmin
  
} from "../controllers/admin.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin); 

// Protected Routes
router.get("/users", adminAuth, getAllUsers);
router.get("/reviews", adminAuth, getAllReviews);
// Get All Bookings
router.get('/bookings',  adminAuth, getAllBookings);
// Admin can update any booking status
router.patch('/bookings/:id/status',  adminAuth, updateBookingStatusAdmin);
router.get('/bookings/:id',  adminAuth, getBookingByIdAdmin);


export default router;
