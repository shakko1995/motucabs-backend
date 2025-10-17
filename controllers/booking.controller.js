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
// import Booking from '../models/booking.model.js';

// // Create a new booking
// export const createBooking = async (req, res) => {
//     try {
//         const { tripDetails, packageDetails, travellerDetails, paymentDetails, type } = req.body;

//         // if (!tripDetails || !packageDetails || !travellerDetails || !paymentDetails || !type) {
//         //     return res.status(400).json({ success: false, message: 'All booking details are required.' });
//         // }

//         const booking = new Booking({
//             userId: req.user.id,
//             tripDetails,
//             packageDetails,
//             travellerDetails,
//             paymentDetails,
//             type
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
//         const { status } = req.query;
//         const query = { userId: req.user.id };
//         if (status) query.status = status;
        
//         const bookings = await Booking.find(query).sort({ createdAt: -1 });
//         res.json({ success: true, bookings });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Failed to fetch bookings.' });
//     }
// };

// // Get booking counts by status
// export const getBookingCounts = async (req, res) => {
//     try {
//         const userId = req.user.id;
        
//         const upcoming = await Booking.countDocuments({ userId, status: "Upcoming" });
//         const confirmed = await Booking.countDocuments({ userId, status: "Confirmed" });
//         const cancelled = await Booking.countDocuments({ userId, status: "Cancelled" });
//         const completed = await Booking.countDocuments({ userId, status: "Completed" });

//         res.json({ 
//             success: true, 
//             counts: {
//                 Upcoming: upcoming,
//                 Confirmed: confirmed,
//                 Cancelled: cancelled,
//                 Completed: completed
//             }
//         });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: "Failed to fetch booking counts" });
//     }
// };

// // Update booking status
// export const updateBookingStatus = async (req, res) => {
//     try {
//         const { status } = req.body;
//         if (!['Upcoming', 'Confirmed', 'Cancelled', 'Completed'].includes(status)) {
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









import Booking from '../models/booking.model.js';
import User from '../models/user.model.js';

// ===============================================
// USER-FACING CONTROLLERS
// (For logged-in users managing their own bookings)
// ===============================================

/**
 * @desc    Create a new booking for the logged-in user
 * @route   POST /api/bookings
 * @access  Private
 */
export const createBooking = async (req, res) => {
    try {
        const newBooking = new Booking({
          
            ...req.body, 
            
           
            userId: req.user.id, 
        });

        await newBooking.save();
        res.status(201).json({ success: true, message: 'Booking confirmed!', booking: newBooking });
    } catch (err) {
        console.error("User Create Booking Error:", err);
        res.status(500).json({ success: false, message: 'Booking failed.', error: err.message });
    }
};

/**
 * @desc    Get all bookings for the currently logged-in user
 * @route   GET /api/bookings/my-bookings
 * @access  Private
 */
export const getMyBookings = async (req, res) => {
    try {
        const { status } = req.query;
        const query = { userId: req.user.id };
        if (status) query.status = status;
        
        const bookings = await Booking.find(query).sort({ createdAt: -1 });
        res.json({ success: true, bookings });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch bookings.' });
    }
};




/**
 * @desc    Cancel a booking owned by the logged-in user
 * @route   PATCH /api/bookings/:id/cancel
 * @access  Private
 */
export const cancelMyBooking = async (req, res) => {
    try {
        const bookingId = req.params.id;
        const userId = req.user.id;

        // 1. Find the booking and ensure it belongs to the user
        const booking = await Booking.findOne({ _id: bookingId, userId: userId });

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found or you are not authorized to cancel it.' });
        }

        // 2. Check the status BEFORE updating
        if (booking.status === 'Completed' || booking.status === 'Cancelled') {
            return res.status(400).json({ success: false, message: `This booking is already ${booking.status.toLowerCase()} and cannot be cancelled.` });
        }

        // 3. If the status is okay, then update it
        booking.status = 'Cancelled';
        await booking.save();

        res.json({ 
            success: true, 
            message: 'Your booking has been successfully cancelled.', 
            booking 
        });

    } catch (err) {
        console.error("Cancel Booking Error:", err);
        res.status(500).json({ success: false, message: 'Failed to cancel the booking.', error: err.message });
    }
};


/**
 * @desc    Get booking counts by status for the logged-in user
 * @route   GET /api/bookings/my-bookings/counts
 * @access  Private
 */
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

/**
 * @desc    Get a single booking by ID for the logged-in user
 * @route   GET /api/bookings/:id
 * @access  Private
 */
export const getBookingById = async (req, res) => {
    try {
        // Security: Ensures a user can only fetch their OWN booking
        const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found.' });
        }
        res.json({ success: true, booking });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch booking details.' });
    }
};


// ===============================================
// ADMIN-ONLY CONTROLLERS
// (For admins managing all bookings)
// ===============================================

/**
 * @desc    Admin: Create a new booking for any user (finds or creates user)
 * @route   POST /api/bookings/admin
 * @access  Admin
 */
export const adminCreateBooking = async (req, res) => {
    const { userName, mobileNumber, ...bookingDetails } = req.body;

    if (!userName || !mobileNumber) {
        return res.status(400).json({ success: false, message: 'User Name and Mobile Number are required.' });
    }

    try {
        // Find user by 'phone' field to match your schema
        let user = await User.findOne({ phone: mobileNumber });

        if (!user) {
            try {
                console.log(`User not found with mobile ${mobileNumber}. Creating new user...`);
                
                // ✅ FIX: Create a new user object that EXACTLY matches your schema
                // (name, phone, and an optional email. No password.)
                user = new User({ 
                    name: userName, 
                    phone: mobileNumber, 
                    email: `${mobileNumber}@example.com`
                });
                
                await user.save();
            } catch (userError) {
                console.error("Failed to create new user:", userError);
                return res.status(400).json({ 
                    success: false, 
                    message: `Failed to create new user. Error: ${userError.message}` 
                });
            }
        }

        const newBooking = new Booking({
            ...bookingDetails,
            userName: user.name,
            mobileNumber: user.phone, // Use the correct field from the user object
            userId: user._id
        });

        await newBooking.save();
        
        res.status(201).json({ 
            success: true, 
            message: 'Booking created by admin successfully!', 
            booking: newBooking 
        });
    } catch (bookingError) {
        console.error("Admin Create Booking Error:", bookingError);
        res.status(500).json({ success: false, message: `Failed to create booking. Error: ${bookingError.message}` });
    }
};

/**
 * @desc    Admin: Get all bookings from all users
 * @route   GET /api/bookings/admin
 * @access  Admin
 */
export const adminGetAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({})
            // ✅ FIX: This will now populate user details if the userId is valid,
            // but will not crash if the userId is null or invalid.
            .populate({
                path: 'userId',
                select: 'name email'
            })
            .sort({ createdAt: -1 });
            
        res.json({ success: true, bookings });

    } catch (err) {
        // Log the actual error to your backend terminal for debugging
        console.error("ADMIN GET ALL BOOKINGS CRASH:", err); 

        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch all bookings.',
            error: err.message 
        });
    }
};

/**
 * @desc    Admin: Update any booking
 * @route   PUT /api/admin/bookings/:id
 * @access  Admin
 */
export const adminUpdateBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found.' });
        }
        res.json({ success: true, message: 'Booking updated successfully!', booking });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to update booking.', error: err.message });
    }
};

/**
 * @desc    Admin: Get any single booking by ID
 * @route   GET /api/admin/bookings/:id
 * @access  Admin
 */
export const adminGetBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('userId', 'name email mobile');
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found.' });
        }
        res.json({ success: true, booking });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch booking details.' });
    }
};

/**
 * @desc    Admin: Delete any booking by ID
 * @route   DELETE /api/admin/bookings/:id
 * @access  Admin
 */
export const adminDeleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found.' });
        }

        res.json({ success: true, message: 'Booking successfully delete ho gayi hai.' });
    } catch (err) {
        console.error("Admin Delete Booking Error:", err);
        res.status(500).json({ success: false, message: 'Failed to delete booking.', error: err.message });
    }
};