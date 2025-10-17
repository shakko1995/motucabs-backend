import mongoose from "mongoose";

const outstationRoundTripSchema = new mongoose.Schema(
  {
    car: {
      type: String,
      enum: ["Mini", "Sedan", "SUV","Traveller / Minivan", "SUV+"],
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    noOfDays: {
      type: Number,
      required: true, // e.g. 1, 2, 3, 45 (Admin decides)
    },
    includingKm: {
      type: Number,
      required: true,
    },
    fare: {
      type: Number,
      required: true, // total package cost
    },
    seater: {
      type: Number,
      required: true, // e.g. 4, 6, 7 seater
    },
    ac: {
      type: Boolean,
      required: true, // true = AC, false = Non-AC
    },
    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "CNG"],
      required: true,
    },
     paymentOptions: {
        type: String,
        enum: ['Both', 'AdvanceOnly', 'FullOnly'],
        default: 'Both'
    },
    advanceAmount: {
      type: Number,
      required: true,
    },
    extraKmRate: {
      type: Number,
      required: true, // Rs/km
    },
    extraHourRate: {
      type: Number,
      required: true, // Rs/hour
    },
    nightDrivingAllowance: {
      type: Number,
      required: true, // Rs/night
    },
  },
  { timestamps: true }
);

export default mongoose.model("OutstationRoundTrip", outstationRoundTripSchema);
