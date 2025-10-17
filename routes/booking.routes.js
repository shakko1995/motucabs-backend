


// import express from 'express';
// import { 
//     createBooking, 
//     getMyBookings, 
//     updateBookingStatus,
//     getBookingById,
//     getBookingCounts 
// } from '../controllers/booking.controller.js';
// import authMiddleware from '../middlewares/auth.middleware.js'; 

// const router = express.Router();

// router.post('/', authMiddleware, createBooking);  

// // IMPORTANT: Place counts route BEFORE /:id route to avoid conflicts
// router.get('/my-bookings/counts', authMiddleware, getBookingCounts);
// router.get('/my-bookings', authMiddleware, getMyBookings);
// router.get('/:id', authMiddleware, getBookingById);

// router.patch('/:id/status', authMiddleware, updateBookingStatus); 

// export default router;




import express from 'express';
import { 
    // User Controllers
    createBooking, 
    getMyBookings, 
    getBookingById,
    getBookingCounts,
    cancelMyBooking,
    
    // Admin Controllers
    adminCreateBooking,
    adminGetAllBookings,
    adminUpdateBooking,
    adminGetBookingById,
    adminDeleteBooking
} from '../controllers/booking.controller.js';

import authMiddleware from '../middlewares/auth.middleware.js'; 
import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();

// ===============================================
// USER ROUTES
// ===============================================

router.post('/', authMiddleware, createBooking);
router.get('/my-bookings/counts', authMiddleware, getBookingCounts);
router.get('/my-bookings', authMiddleware, getMyBookings);
router.get('/:id', authMiddleware, getBookingById);
router.patch('/:id/cancel', authMiddleware, cancelMyBooking);

// ===============================================
// ADMIN ROUTES
// ===============================================

router.post('/admin', authMiddleware, adminAuth, adminCreateBooking);
router.get('/admin', authMiddleware, adminAuth, adminGetAllBookings);
router.get('/admin/:id', authMiddleware, adminAuth, adminGetBookingById);
router.put('/admin/:id', authMiddleware, adminAuth, adminUpdateBooking);
router.delete('/admin/:id', authMiddleware, adminAuth, adminDeleteBooking);

export default router;