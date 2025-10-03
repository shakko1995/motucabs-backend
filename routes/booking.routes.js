// booking.routes.js
import express from 'express';
import { createBooking, getMyBookings, updateBookingStatus,getBookingById } from '../controllers/booking.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js'; 
const router = express.Router();

router.post('/', authMiddleware, createBooking);  
// router.get('/my-bookings/counts', authMiddleware, getBookingCounts);
router.get('/my-bookings', authMiddleware, getMyBookings);

  
router.patch('/:id/status', authMiddleware, updateBookingStatus); 
router.get('/:id', authMiddleware, getBookingById);



export default router;
