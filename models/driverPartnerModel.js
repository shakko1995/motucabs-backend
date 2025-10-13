import mongoose from "mongoose";

// Sub-schema for fleet vehicles
const fleetSchema = new mongoose.Schema({
  vehicleType: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  capacity: { type: Number }, // optional field, e.g., seating or load capacity
}, { _id: false });

// Sub-schema for FAQs
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
}, { _id: false });

// Sub-schema for content sections
const sectionSchema = new mongoose.Schema({
  heading: { type: String },
  headingType: { type: String, enum: ["h1", "h2", "h3", "h4", "h5", "h6", "p"], default: "h2" },
  subheading: { type: String },
  paragraph: { type: String },
  paragraphAlign: { type: String, enum: ["left", "center", "right"], default: "left" },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 }
}, { _id: false });


// Main Driver Partner Schema
const driverPartnerSchema = new mongoose.Schema({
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

  // Basic Info
  title: { type: String },
  description: { type: String },
  metaTitle: { type: String },
  metaDescription: { type: String },

  // Fleet info for this city/region
  fleets: {
    type: [fleetSchema],
    default: []
  },

  // FAQs specific to driver partners
  faqs: {
    type: [faqSchema],
    default: []
  },

  // Page content sections
  sections: {
    type: [sectionSchema],
    default: []
  },
}, {
  timestamps: true,
});

driverPartnerSchema.index({ city: 1 }, { unique: true });

const DriverPartner = mongoose.model('DriverPartner', driverPartnerSchema);
export default DriverPartner;
