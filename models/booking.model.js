import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    tripDetails: { type: Object, required: true },
    packageDetails: { type: Object, required: true },
    travellerDetails: { type: Object, required: true },
    paymentDetails: {
        totalFare: { type: Number, required: true },
        advanceAmount: { type: Number, required: true },
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);