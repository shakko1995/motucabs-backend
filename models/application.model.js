import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    jobTitle: { type: String, required: true },
    jobId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    resumePath: { type: String, required: true } // Path to the uploaded resume file
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);