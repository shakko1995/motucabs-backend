

// Outstation Package Model(One Way)
import mongoose from "mongoose";

const outstationPackageSchema = new mongoose.Schema({
    state: {
        type: String,
        required: true
    },
    vehicleType: {
        type: String,
        enum: ["Mini", "Sedan", "SUV", "SUV+"],
        required: true
    },
    ac: { // true = AC, false = Non-AC
        type: Boolean,
        required: true
    },
    ratePerKm: { // Rs/km
        type: Number,
        required: true
    },
    advanceAmount: {
        type: Number,
        required: true
    },
    NightDrivingAllowance: { // Rs/Km
        type: Number,
        required: true
    }
}, { timestamps: true });

export default mongoose.model("OutstationPackage", outstationPackageSchema);