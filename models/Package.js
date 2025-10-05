import mongoose from "mongoose";

/* ---------------------------------------
✅ PACKAGE SCHEMA
----------------------------------------*/
const itinerarySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String },
  description: { type: String }
});

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    
    // --- Origin Info (Filter by state/city)
    fromState: { type: String, required: true },
    fromCity: { type: String, required: true },

    // --- Duration
    nights: { type: Number, required: true },
    days: { type: Number, required: true },

    // --- Pricing
    price: { type: Number, required: true },
    discountPrice: { type: Number },

    // --- Category
    category: { type: String, default: "General" },

    // --- Images
    images: [{ type: String }],

    // --- Itinerary
    itinerary: [itinerarySchema],

    // --- SEO
    metaTitle: { type: String },
    metaDescription: { type: String },
    metaKeywords: [String],

    // --- Flags
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },

    // --- Admin Info
    createdBy: { type: String, default: "Admin" }
  },
  { timestamps: true }
);

packageSchema.index({ title: "text", description: "text", fromState: 1, fromCity: 1 });

export default mongoose.model("Package", packageSchema);
