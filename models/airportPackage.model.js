import mongoose from "mongoose";

const airportPackageSchema = new mongoose.Schema({
  packageKm: {
    type: Number,
    required: true
  }, // e.g., 15
  state: {
    type: String,
    required: true
  }, // e.g., West Bengal
  packageCost: {
    type: Number,
    required: true
  },
  ac: {
    type: Boolean,
    required: true
  }, // 1 = AC, 0 = Non-AC
  seater: {
    type: Number,
    required: true
  }, // 4 or 6
  vehicleType: {
    type: String,
    enum: ["Mini", "Sedan","Traveller / Minivan","SUV+","SUV"],
    required: true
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
  waitingTimeCharge: {
    type: Number,

    required: true
  }, // Rs/hour
  nightDrivingCharge: {
    type: Number,
    required: true
  },
  extraKmCharge: {
    type: Number,
    required: true
  }
}, { timestamps: true });

export default mongoose.model("AirportPackage", airportPackageSchema);
