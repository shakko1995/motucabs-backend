import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({
    title: { type: String, required: true },
    summary: { type: String, required: true },
    externalLink: { type: String, required: true },
    publicationDate: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model("News", newsSchema);