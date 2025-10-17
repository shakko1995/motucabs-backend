
import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        query: {
            type: String,
            required: true
        },
        type: {
            type: String,
           enum: [
                "pickup", "drop", "rental", "One way", "Round trip", 
                "Multi city", "Pick-up from", "Drop-off"
            ],
            required: true
        },
        tab: {
            type: String,
            enum: ["Airport Rides", "Outstation", "Rentals"],
            required: true
        },
        resultsCount: {
            type: Number,
            default: 0
        },
    },
    { timestamps: true }
);

export default mongoose.model("SearchHistory", searchHistorySchema);
