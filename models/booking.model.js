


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
//     type: { 
//         type: String, 
//         enum: ["Outstation", "Rental", "Airport", "Multi-City"],
//         //required: true 
//     },
//     status: { 
//         type: String, 
//         enum: ['Upcoming', 'Confirmed', 'Cancelled', 'Completed'], 
//         default: 'Upcoming' 
//     },
//     createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model('Booking', bookingSchema);





import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    // User and Trip Details
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Can be null if it's a new user
    userName: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    bookingType: { 
        type: String, 
        enum: ["Outstation", "Rental", "Airport", "Multi-City", "One way"],
        required: true 
    },
    
    // Location and Time Details
    pickupLocation: { type: String, required: true },
    dropLocation: { type: String }, 
    pickupDate: { type: Date, required: true },
    pickupTime: { type: String, required: true },
    pincode: { type: String },
    pickupLatitude: { type: Number },
    pickupLongitude: { type: Number },
    dropLatitude: { type: Number },
    dropLongitude: { type: Number },
    distance: { type: Number },

    // Vehicle and Pilot Details
    vehicleType: { 
        type: String,
        
        enum: [
            "Sedan", 
            "SUV", 
            "Mini",
            "SUV+",
            "Traveller/Minivan"
        ]
    },
    seater: { type: Number },
    ac: { type: String, enum: ['AC', 'Non-AC'], default: 'AC' },
    pilotId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pilot' }, // For "Allocate our pilot"

    // Charges and Allowances
    paymentMethod: { type: String, default: 'Cash' },
    driverNightAllowance: { type: Number, default: 0 },
    tollCharges: { type: String, enum: ['Included', 'Excluded'], default: 'Excluded' },
    extraKm: { type: Number },
    extraHour: { type: String },
    waitingCharge: { type: Number, default: 0 },

    // Optional Add-ons
    assuredLuggage: {
        selected: { type: Boolean, default: false },
        price: { type: Number, default: 1001 }
    },
    confirmCarModel: {
        selected: { type: Boolean, default: false },
        price: { type: Number, default: 751 }
    },
    petAllowance: {
        selected: { type: Boolean, default: false },
        price: { type: Number, default: 1001 }
    },
    refundableBooking: {
        selected: { type: Boolean, default: false },
        price: { type: Number, default: 751 }
    },

    // Final Fare Details
    fare: { type: Number, default: 0 },
    totalFare: { type: Number, default: 0 },
    advanceAmount: { type: Number, default: 0 },
    pilotShare: { type: Number, default: 0 },
    companyShare: { type: Number, default: 0 },

    // Booking Status
    status: { 
        type: String, 
        enum: ['Upcoming', 'Confirmed', 'Cancelled', 'Completed', 'Assigned'], 
        default: 'Upcoming' 
    },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);