// SiteMap Use Rental Model



import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    hours: { type: Number, required: true },
    distanceLimitKm: { type: Number, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
);

const outstationFareSchema = new mongoose.Schema(
  {
    destination: { type: String, required: true },
    startingPrice: { type: Number, required: true },
  },
  { _id: false }
);
const faqSchema = new mongoose.Schema({
    question: { type: String, required: true },
    answer: { type: String, required: true }
});

const carRentalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: [String], default: [] },
    atAGlance: { type: String }, // For the "Delhi at a Glance" section

    packages: { type: [packageSchema], default: [] },
    outstationFares: { type: [outstationFareSchema], default: [] },

    whyBook: {
      type: [String],
      default: [
        "Affordable hourly packages",
        "Professional drivers",
        "Free cancellation",
        "Tolls included",
        "No hidden charges",
        "Clean & sanitized cabs",
      ],
    },

    extraInfo: {
      type: String,
      default:
        "Book hourly rentals for business meetings, shopping trips, weddings or sightseeing.",
    },
    faqs: [faqSchema],

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const CarRental = mongoose.model("CarRental", carRentalSchema);
export default CarRental;



// bbtech04_db_user   pdncFNa5XzJUYddh