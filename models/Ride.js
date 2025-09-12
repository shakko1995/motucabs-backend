// models/Ride.js
import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  rideType: {
    type: String,
    enum: ["airport", "outstation", "daytrip"],
    required: true

  },

  // Common fields
  pickupLocation: {
    type: String,
    required: true
  },
  dropLocation: {
    type: String
  },
  pickupDate: {
    type: Date,
    required: true
  },
  pickupTime: {
    type: String,
    required: true
  },

  // Airport Rides
  airportOption: {
    type: String,
    enum: ["pickup", "dropoff"],
    default: "dropoff"
  },

  // Outstation
  tripOption: {
    type: String,
    enum: ["oneway", "roundtrip", "multicity"],
    default: "oneway"
  },
  returnDate: {
    type: Date
  },
  returnTime: {
    type: String
  },
  tripPlan: [
    {
      location: String,
      date: Date,
      time: String,
    }
  ],

  // Day Trips
  durationHours: {
    type: Number
  },
  includedKm: {
    type: Number
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Ride", rideSchema);
