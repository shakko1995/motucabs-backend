// SiteMap For Popular Models 

import mongoose from "mongoose";

// Section Schema (for multiple content blocks, headings, images, paragraphs)
const sectionSchema = new mongoose.Schema({
  heading: { type: String },
  headingType: { type: String, enum: ["h1", "h2", "h3","h4", "h5", "h6", "p"], default: "h2" }, 
  subheading: { type: String },
  paragraphAlign: { type: String, enum: ["left", "center", "right"], default: "left" }, 
  paragraph: { type: String },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 }
});

// Fare Schema (for route-specific fares)
const fareSchema = new mongoose.Schema(
  {
    vehicleType: { type: String, required: true }, // e.g. "Sedan", "SUV"
    price: { type: Number, required: true }, // e.g. 2500
  },
  { _id: false }
);

// FAQ Schema
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
});

// Description Schema
const descriptionBlockSchema = new mongoose.Schema(
  {
    title: { type: String },
    content: { type: String },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

// ✅ Popular Route Schema
const popularRouteSchema = new mongoose.Schema(
  {
    from: { type: String, required: true },
    to: { type: String, required: true },
    slug: { type: String, required: true, unique: true }, // e.g. "delhi-dehradun"

    // ✅ Trip type (set by admin)
    tripType: { type: String, enum: ["one-way", "round-trip", "multi-city"], default: "one-way" },

    // ✅ Distance & duration (optional)
    distance: { type: Number }, // in km
    duration: { type: String }, // e.g. "5h 30m"

    // ✅ Multiple description blocks
    descriptions: { type: [descriptionBlockSchema], default: [] },

    // ✅ Dynamic content sections
    sections: { type: [sectionSchema], default: [] },

    // ✅ Multiple fares (different car types)
    fares: { type: [fareSchema], default: [] },

    // ✅ FAQs
    faqs: { type: [faqSchema], default: [] },

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const PopularRoute = mongoose.model("PopularRoute", popularRouteSchema);
export default PopularRoute;
