import mongoose from "mongoose";

// Sub-schema for fleet types (if needed)
const fleetSchema = new mongoose.Schema({
  vehicleType: { type: String, required: true },
  capacity: { type: Number },
  description: { type: String },
}, { _id: false });

// Sub-schema for FAQs
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
}, { _id: false });

// Sub-schema for sections
const sectionSchema = new mongoose.Schema({
  heading: { type: String },
  headingType: { type: String, enum: ["h1", "h2", "h3", "h4", "h5", "h6", "p"], default: "h2" },
  subheading: { type: String },
  paragraph: { type: String },
  paragraphAlign: { type: String, enum: ["left", "center", "right"], default: "left" },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 },
}, { _id: false });

// Main Car Attachment schema
const carAttachmentSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  title: { type: String },
  description: { type: String },
  metaTitle: { type: String },
  metaDescription: { type: String },

  fleets: {
    type: [fleetSchema],
    default: []
  },

  faqs: {
    type: [faqSchema],
    default: []
  },

  sections: {
    type: [sectionSchema],
    default: []
  },
}, { timestamps: true });

carAttachmentSchema.index({ city: 1 }, { unique: true });

const CarAttachment = mongoose.model("CarAttachment", carAttachmentSchema);
export default CarAttachment;
