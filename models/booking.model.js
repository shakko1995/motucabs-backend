// import mongoose from 'mongoose';

// const bookingSchema = new mongoose.Schema({
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//     tripDetails: { type: Object, required: true },
//     packageDetails: { type: Object, required: true },
//     travellerDetails: { type: Object, required: true },
//     paymentDetails: {
//         totalFare: Number,
//         advanceAmount: Number,
//         paymentOption: { type: String, enum: ['advance', 'full'] },
//         amountPaid: Number,
//     },
//     // type: { type: String, enum: ["Outstation", "Rental", "Airport", "Multi-City"] },
//     status: { 
//         type: String, 
//         enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'], 
//         default: 'Pending' 
//     },
//     createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model('Booking', bookingSchema);


import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tripDetails: { type: Object, required: true },
    packageDetails: { type: Object, required: true },
    travellerDetails: { type: Object, required: true },
    paymentDetails: {
        totalFare: Number,
        advanceAmount: Number,
        paymentOption: { type: String, enum: ['advance', 'full'] },
        amountPaid: Number,
    },
    type: { 
        type: String, 
        enum: ["Outstation", "Rental", "Airport", "Multi-City"],
        //required: true 
    },
    status: { 
        type: String, 
        enum: ['Upcoming', 'Confirmed', 'Cancelled', 'Completed'], 
        default: 'Upcoming' 
    },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Booking', bookingSchema);