import Booking from '../models/booking.model.js';

// For users to create a new booking
export const createBooking = async (req, res) => {
    try {
        const newBooking = await Booking.create(req.body);
        res.status(201).json({ success: true, message: "Booking request sent successfully!", data: newBooking });
    } catch (err) {
        res.status(400).json({ success: false, message: "Failed to create booking.", error: err.message });
    }
};

// ✅ Get all bookings (Admin Only)
export const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            // Populate replaces the userId with the actual user's details
            .populate('userId', 'name email phone')
            // Sort to show the latest bookings first
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: bookings });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to fetch bookings.", error: err.message });
    }
};