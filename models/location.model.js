import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
  {
    address: { 
        type: String, 
        required: true 
    },
    lat: Number,
    lng: Number
  },
  { timestamps: true }
);

export default mongoose.model("Location", locationSchema);
