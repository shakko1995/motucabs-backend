import mongoose from "mongoose";

const HeroSchema = new mongoose.Schema(
  {
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    carType: { 
      type: String, 
      enum: ["Hatchback", "Sedan", "SUV", "Prime SUV+", "Traveller"],
      required: true
    },
    noOfCars: { 
      type: String, 
      enum: ["Upto 5+", "Upto 10+", "Upto 25+", "Upto 50+"],
      required: true
    },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String }, // optional
  },
  { timestamps: true }
);

const HeroModel = mongoose.model("HeroModel", HeroSchema);

export default HeroModel;
