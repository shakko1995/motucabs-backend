// import mongoose from "mongoose";

// /* ---------------------------------------
// ✅ PACKAGE SCHEMA
// ----------------------------------------*/
// const itinerarySchema = new mongoose.Schema({
//   day: { type: Number, required: true },
//   title: { type: String },
//   description: { type: String }
// });

// const packageSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     slug: { type: String, required: true, unique: true },
//     description: { type: String },
    
//     // --- Origin Info (Filter by state/city)
//     fromState: { type: String, required: true },
//     fromCity: { type: String, required: true },

//     // --- Duration
//     nights: { type: Number, required: true },
//     days: { type: Number, required: true },

//     // --- Pricing
//     price: { type: Number, required: true },
//     discountPrice: { type: Number },

//     // --- Category
//     category: { type: String, default: "General" },

//     // --- Images
//     images: [{ type: String }],

//     // --- Itinerary
//     itinerary: [itinerarySchema],

//     // --- SEO
//     metaTitle: { type: String },
//     metaDescription: { type: String },
//     metaKeywords: [String],

//     // --- Flags
//     isActive: { type: Boolean, default: true },
//     isFeatured: { type: Boolean, default: false },

//     // --- Admin Info
//     createdBy: { type: String, default: "Admin" }
//   },
//   { timestamps: true }
// );

// packageSchema.index({ title: "text", description: "text", fromState: 1, fromCity: 1 });

// export default mongoose.model("Package", packageSchema);



import mongoose from "mongoose";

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
    
    fromState: { type: String, required: true },
    fromCity: { type: String, required: true },
    
    nights: { type: Number, required: true },
    days: { type: Number, required: true },
    
    price: { type: String, required: true },

    discountPrice: { type: Number },
    
    category: { type: String, default: "General" },
    images: [{ type: String }],
    itinerary: [itinerarySchema],
    
    // New fields
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    notes: [{ type: String }],
    destinations: [{
      name: { type: String },
      description: { type: String }
    }],
    
    metaTitle: { type: String },
    metaDescription: { type: String },
    metaKeywords: [String],
    
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    createdBy: { type: String, default: "Admin" }
  },
  { timestamps: true }
);

packageSchema.index({ title: "text", description: "text", fromState: 1, fromCity: 1 });

export default mongoose.model("Package", packageSchema);