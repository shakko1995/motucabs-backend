import express from "express";
import {
  registerAdmin,
  loginAdmin,
  getAllUsers,
  getAllReviews,
  logoutAdmin,
  getAllBookings,
  getBookingByIdAdmin,
  updateBookingStatusAdmin,
  createBookingByAdmin,
  updateBookingAdmin,
  deleteBookingByAdmin
  
} from "../controllers/admin.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";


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
//create booking 
router.post("/bookings", adminAuth, createBookingByAdmin);
// update booking
router.put("/bookings/:id", adminAuth, updateBookingAdmin);
// delete booking
router.delete("/bookings/:id", adminAuth, deleteBookingByAdmin);


export default router;
