
// import mongoose from "mongoose";

// const airportSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true }, // e.g. "Delhi Airport"
//     slug: { type: String, required: true, unique: true }, // e.g. "delhi-airport"
//     city: { type: String, required: true }, // e.g. "Delhi"
//     state: { type: String },
//     isActive: { type: Boolean, default: true }
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Airport", airportSchema);



import mongoose from "mongoose";

const transferSchema = new mongoose.Schema(
  {
    destination: { type: String, required: true },
    price: { type: Number, required: true }, // store price in INR
  },
  { _id: false }
);

const airportSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },      // e.g. "Amritsar Airport"
    code: { type: String, required: true },      // e.g. "ATQ"
    slug: { type: String, required: true, unique: true }, // e.g. "amritsar-airport"

    description: {
      type: String,
      required: true,
      // Detailed info about airport transfers
    },

    transfers: {
      type: [transferSchema],
      default: [],
    },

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
  },
  { timestamps: true }
);

const Airport = mongoose.model("Airport", airportSchema);
export default Airport;
