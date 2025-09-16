import mongoose from "mongoose";

const outstationRoundTripSchema = new mongoose.Schema({
  car: {
    type: String,
    enum: ["Mini", "Sedan", "SUV", "SUV+"],
    required: true,
  },
  state: { type: String, required: true },
  noOfDays: { type: Number, required: true }, // e.g. 1,2,3,45 (Admin decides)
  includingKm: { type: Number, required: true },
  fare: { type: Number, required: true }, // Total package cost
  extraKmRate: { type: Number, required: true }, // Rs/km
  extraHourRate: { type: Number, required: true }, // Rs/hour
  nightDrivingAllowance: { type: Number, required: true }, // Rs/night
}, { timestamps: true });

export default mongoose.model("OutstationRoundTrip", outstationRoundTripSchema);


