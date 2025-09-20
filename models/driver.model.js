// Cab for Vendors Form 


import mongoose from "mongoose";

const driverApplicationSchema = new mongoose.Schema(
  {
    firstName: { 
        type: String, 
        required: [true, "First name is required"] 
    },
    lastName: { 
        type: String, 
        required: [true, "Last name is required"] 
    },
    phone: { 
        type: String, 
        required: [true, "Phone number is required"] 
    },
    email: { 
        type: String, 
        required: [true, "Email is required"],
        unique: true,
        lowercase: true
    },
    city: { 
        type: String, 
        required: [true, "City is required"] 
    },
    driverLicenseNumber: { 
        type: String, 
        required: [true, "Driver license number is required"],
        unique: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    }
  },
  { timestamps: true }
);

export default mongoose.model("DriverApplication", driverApplicationSchema);