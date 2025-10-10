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
});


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
});

const oneWayRouteSchema = new mongoose.Schema({
  fromCity: {
    type: String,
    required: true,
    trim: true,
  },
  toCity: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  
  // Basic trip info
  distance: { type: Number }, // in km
  duration: { type: String }, // e.g., "5h 30m"
  description: { type: String },

  // Multiple fares for different car types
  fares: {
    type: [fareSchema],
    default: []
  },
  
  // A list of frequently asked questions for the route
  faqs: {
    type: [faqSchema],
    default: []
  },

  
  sections: {
    type: [sectionSchema],
    default: []
  },
  
}, {
  timestamps: true,
});

oneWayRouteSchema.index({ fromCity: 1, toCity: 1 }, { unique: true });

const OneWayRoute = mongoose.model('OneWayRoute', oneWayRouteSchema);
export default OneWayRoute;