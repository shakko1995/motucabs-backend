// tempo-travellers/a-to-b Model File



import mongoose from "mongoose";

// Sub-schema for different vehicle fares
const fareSchema = new mongoose.Schema({
  vehicleType: { type: String, required: true },
  price: { type: Number, required: true },
}, { _id: false });

// Sub-schema for FAQs
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
}, { _id: false });

// Sub-schema for sections
const sectionSchema = new mongoose.Schema({
  heading: { type: String },
  headingType: { type: String, enum: ["h1","h2","h3","h4","h5","h6","p"], default:"h2" },
  subheading: { type: String },
  paragraph: { type: String },
  paragraphAlign: { type: String, enum:["left","center","right"], default:"left" },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 }
}, { _id: false });

// Main schema
const tempoTravellerRouteSchema = new mongoose.Schema({
  fromCity: { type: String, required: true, trim: true },
  toCity: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },

  // Basic trip info
  distance: { type: Number },
  duration: { type: String },
  description: { type: String },

  fares: { type: [fareSchema], default: [] },
  faqs: { type: [faqSchema], default: [] },
  sections: { type: [sectionSchema], default: [] },

}, { timestamps: true });

tempoTravellerRouteSchema.index({ fromCity:1, toCity:1 }, { unique: true });

const TempoTravellerRoute = mongoose.model("TempoTravellerRoute", tempoTravellerRouteSchema);
export default TempoTravellerRoute;
