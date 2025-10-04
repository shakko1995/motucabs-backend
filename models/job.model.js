import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    jobId: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    experience: { type: String },
    location: { type: String },
    openings: { type: Number },
    responsibilities: [String],
    requirements: [String]
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);