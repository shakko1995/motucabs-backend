import mongoose from "mongoose";

// Section Schema (for multiple content blocks, headings, images, paragraphs)
const sectionSchema = new mongoose.Schema({
  heading: { type: String },
  headingType: { type: String, enum: ["h1","h2","h3","h4","h5","h6","p"], default: "h2" },
  subheading: { type: String },
  paragraphAlign: { type: String, enum: ["left","center","right"], default: "left" },
  paragraph: { type: String },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 }
});

// FAQ Schema
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
});

// Transfer Schema
const transferSchema = new mongoose.Schema(
  {
    destination: { type: String, required: true },
    price: { type: Number, required: true }, // in INR
  },
  { _id: false }
);

// ✅ Updated Airport Schema (No banner)
const airportSchema = new mongoose.Schema({
  name: { type: String, required: true },          // e.g. "Amritsar Airport"
  code: { type: String, required: true },          // e.g. "ATQ"
  slug: { type: String, required: true, unique: true },

  description: { type: String, required: true },

  // Airport transfers
  transfers: { type: [transferSchema], default: [] },

  // Dynamic content sections
  sections: { type: [sectionSchema], default: [] },

  // FAQs
  faqs: { type: [faqSchema], default: [] },

  whyBook: {
    type: [String],
    default: [
      "Excellent reputation",
      "No credit card fees",
      "Tolls included",
      "Free cancellation",
      "Professional drivers",
      "Hassle-free booking",
    ],
  },

  extraInfo: {
    type: String,
    default:
      "Don’t worry our drivers track your flight and plan to be at the airport when your flight arrives. Just remember to share your flight details with us.",
  },

  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Airport = mongoose.model("Airport", airportSchema);
export default Airport;
