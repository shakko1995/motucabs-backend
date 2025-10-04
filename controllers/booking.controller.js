// import Booking from '../models/booking.model.js';

// // Create a new booking
// // Create a new booking
// export const createBooking = async (req, res) => {
//     try {
//         const { tripDetails, packageDetails, travellerDetails, paymentDetails } = req.body;

//         if (!tripDetails || !packageDetails || !travellerDetails || !paymentDetails) {
//             return res.status(400).json({ success: false, message: 'All booking details are required.' });
//         }

//         // Ensure type is present in packageDetails
//         // if (!packageDetails.type) {
//         //     return res.status(400).json({ success: false, message: 'Booking type is required.' });
//         // }

//         const booking = new Booking({
//             userId: req.user.id,
//             tripDetails,
//             packageDetails,
//             travellerDetails,
//             paymentDetails,
//             // type: packageDetails.type // <- get type from packageDetails sent from frontend
//         });

//         await booking.save();
//         res.json({ success: true, message: 'Booking confirmed!', booking });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Booking failed.' });
//     }
// };

// // Get all bookings for logged-in user
// export const getMyBookings = async (req, res) => {
//     try {
//         const { status } = req.query; // Optional filter
//         const query = { userId: req.user.id };
//         if (status) query.status = status; // Only fetch bookings of that status
//         const bookings = await Booking.find(query).sort({ createdAt: -1 });
//         res.json({ success: true, bookings });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Failed to fetch bookings.' });
//     }
// };
// // Update booking status
// export const updateBookingStatus = async (req, res) => {
//     try {
//         const { status } = req.body;
//         if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
//             return res.status(400).json({ success: false, message: 'Invalid status.' });
//         }

//         const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
//         if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

//         booking.status = status;
//         await booking.save();

//         res.json({ success: true, message: 'Booking status updated.', booking });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Failed to update booking status.' });
//     }
// };

// // Get single booking by ID for logged-in user
// export const getBookingById = async (req, res) => {
//     try {
//         const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
//         if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

//         res.json({ success: true, booking });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Failed to fetch booking details.' });
//     }
// };

// booking.controller.js
// export const getBookingCounts = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const confirmed = await Booking.countDocuments({ userId, status: "Confirmed" });
//     const cancelled = await Booking.countDocuments({ userId, status: "Cancelled" });
//     const completed = await Booking.countDocuments({ userId, status: "Completed" });

//     res.json({ success: true, confirmed, cancelled, completed });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Failed to fetch booking counts" });
//   }
// };



// New
import Booking from '../models/booking.model.js';

// Create a new booking
export const createBooking = async (req, res) => {
    try {
        const { tripDetails, packageDetails, travellerDetails, paymentDetails, type } = req.body;

        // if (!tripDetails || !packageDetails || !travellerDetails || !paymentDetails || !type) {
        //     return res.status(400).json({ success: false, message: 'All booking details are required.' });
        // }

        const booking = new Booking({
            userId: req.user.id,
            tripDetails,
            packageDetails,
            travellerDetails,
            paymentDetails,
            type
        });

        await booking.save();
        res.json({ success: true, message: 'Booking confirmed!', booking });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Booking failed.' });
    }
};

// Get all bookings for logged-in user
export const getMyBookings = async (req, res) => {
    try {
        const { status } = req.query;
        const query = { userId: req.user.id };
        if (status) query.status = status;
        
        const bookings = await Booking.find(query).sort({ createdAt: -1 });
        res.json({ success: true, bookings });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Failed to fetch bookings.' });
    }
};

// Get booking counts by status
export const getBookingCounts = async (req, res) => {
    try {
        const userId = req.user.id;
        
        const upcoming = await Booking.countDocuments({ userId, status: "Upcoming" });
        const confirmed = await Booking.countDocuments({ userId, status: "Confirmed" });
        const cancelled = await Booking.countDocuments({ userId, status: "Cancelled" });
        const completed = await Booking.countDocuments({ userId, status: "Completed" });

        res.json({ 
            success: true, 
            counts: {
                Upcoming: upcoming,
                Confirmed: confirmed,
                Cancelled: cancelled,
                Completed: completed
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Failed to fetch booking counts" });
    }
};

// Update booking status
export const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!['Upcoming', 'Confirmed', 'Cancelled', 'Completed'].includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status.' });
        }

        const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

        booking.status = status;
        await booking.save();

        res.json({ success: true, message: 'Booking status updated.', booking });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Failed to update booking status.' });
    }
};

// Get single booking by ID for logged-in user
export const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

        res.json({ success: true, booking });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Failed to fetch booking details.' });
    }
};