import express from "express";
import { createBooking, getBookings } from "../controllers/booking.controller.js";
import  authMiddleware  from "../middlewares/auth.middleware.js";
import { adminAuth } from "../middlewares/adminAuth.js"; // Make sure you have this middleware

const router = express.Router();

// Route for a USER to create a booking
router.post("/",authMiddleware , createBooking);

// Route for an ADMIN to get all bookings
router.get("/", adminAuth, getBookings);

export default router;