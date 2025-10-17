import mongoose from "mongoose";

const rentalPackageSchema = new mongoose.Schema(
    {
        uptoHour: {
            type: Number,
            required: true
        },
        state: {
            type: String,
            required: true
        },
        uptoKm: {
            type: Number,
            required: true
        },
        packageRate: {
            type: Number,
            required: true
        },
        ac: {
            type: Boolean,
            required: true
        },
        seater: {
            type: Number,
            required: true
        },
        vehicleType: {
            type: String,
            enum: ["Mini", "Sedan","Traveller / Minivan","SUV+", "SUV"],
            required: true,
        },
        advanceAmount: {
            type: Number,
            required: true
        },
        paymentOptions: {
            type: String,
            enum: ['Both', 'AdvanceOnly', 'FullOnly'],
            default: 'Both'
        },
        rates: {
            extraKmRate: {
                type: Number,
                required: true
            },
            extraHourRate: {
                type: Number,
                required: true

            },
            nightDrivingAllowance: {
                type: Number,
                required: true
            },
        },
    },
    { timestamps: true }
);

export default mongoose.model("RentalPackage", rentalPackageSchema);
