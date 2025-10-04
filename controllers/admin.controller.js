import bcrypt from "bcryptjs";
import Admin from "../models/admin.model.js";
import User from "../models/user.model.js";
import {Review }from "../models/Review.js";
// import Ride from "../models/ride.model.js";
import { generateToken } from "../utils/jwt.js";
import Booking from '../models/booking.model.js';

// Admin Register
export const registerAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const exists = await Admin.findOne({ email });
    if (exists) return res.status(409).json({ message: "Admin already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ name, email, password: hashed });

    res.status(201).json({ message: "Admin created", admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) {
    next(err);
  }
};

// Admin Login
export const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    const token = generateToken({ id: admin._id, role: admin.role });

    res.json({ message: "Admin login successful", token });
  } catch (err) {
    next(err);
  }
};

// Admin Fetch All Users
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

// Admin Fetch All Reviews
export const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find().populate("user", "name email");
    res.json({ reviews });
  } catch (err) {
    next(err);
  }
};


// // Admin Fetch All Rides
// export const getAllRides = async (req, res, next) => {
//   try {
//     const rides = await Ride.find().populate("user", "name phone");
//     res.json({ rides });
//   } catch (err) {
//     next(err);
//   }
// };

//Admin Logout
export const logoutAdmin = async (req, res, next) => {
  try {
    
    res.status(200).json({ message: "Admin logged out successfully" });
  } catch (err) {
    next(err);
  }
};


// get All Bookings
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json({ success: true, bookings });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Failed to fetch all bookings.' });
    }
};

// Get single booking by ID (admin)
export const getBookingByIdAdmin = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    res.json({ success: true, booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch booking details.' });
  }
};

// Update booking status (admin)
export const updateBookingStatusAdmin = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'Confirmed', 'Cancelled', 'Completed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true } // ensures status enum validation
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({ success: true, message: 'Booking status updated', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update booking status' });
  }
};

// ✅ Create Booking (Admin can create on behalf of any user)
export const createBookingByAdmin = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // <--- log incoming data

    const { userId, tripDetails, packageDetails, travellerDetails, paymentDetails, status } =
      req.body;

    if (!userId || !tripDetails || !packageDetails || !travellerDetails || !paymentDetails) {
      return res.status(400).json({
        success: false,
        message: "Missing required booking details.",
      });
    }

    const userExists = await User.findById(userId);
    if (!userExists)
      return res.status(404).json({ success: false, message: "User not found." });

    const booking = await Booking.create({
      userId,
      tripDetails,
      packageDetails,
      travellerDetails,
      paymentDetails,
      status: status || "Confirmed",
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking,
    });
  } catch (err) {
    console.error("CREATE BOOKING ERROR:", err); // <--- log full error
    res
      .status(500)
      .json({ success: false, message: "Failed to create booking." });
  }
};


// ✅ Update Booking (Admin)
export const updateBookingAdmin = async (req, res) => {
  try {
    const updates = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!booking)
      return res.status(404).json({ success: false, message: "Booking not found" });

    res.json({ success: true, message: "Booking updated successfully", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update booking." });
  }
};

// ✅ Delete Booking (Admin)
export const deleteBookingByAdmin = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking)
      return res.status(404).json({ success: false, message: "Booking not found" });

    res.json({ success: true, message: "Booking deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to delete booking." });
  }
};

