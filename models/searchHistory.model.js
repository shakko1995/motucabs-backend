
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
            enum: ["pickup", "drop"],
            required: true
        },
        tab: {
            type: String,
            enum: ["Airport Rides", "Outstation", "Day Trips"],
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
