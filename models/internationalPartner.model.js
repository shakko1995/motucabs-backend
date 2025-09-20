import mongoose from "mongoose";

const internationalPartnerSchema = new mongoose.Schema(
  {
    fullName: { 
        type: String, 
        required: [true, "Full name is required"] 
    },
    companyName: { 
        type: String, 
        required: [true, "Company name is required"] 
    },
    email: { 
        type: String, 
        required: [true, "Email is required"],
        unique: true,
        lowercase: true
    },
    phone: { 
        type: String, 
        required: [true, "Phone number is required"] 
    },
    country: {
        type: String,
        required: [true, "Country is required"]
    },
    message: { 
        type: String 
    },
    status: {
        type: String,
        enum: ['Pending', 'Contacted', 'Approved', 'Rejected'],
        default: 'Pending'
    }
  },
  { timestamps: true }
);

export default mongoose.model("InternationalPartner", internationalPartnerSchema);