// // SiteMap Oustation Model

// import mongoose from "mongoose";



// const sectionSchema = new mongoose.Schema({
//   heading: { type: String }, // Text for heading
//   headingType: { type: String, enum: ["h1", "h2", "h3","h4", "h5", "h6", "p"], default: "h2" }, // ✅ admin decides alignment
//   subheading: { type: String },
//   paragraphAlign: { type: String, enum: ["left", "center", "right"], default: "left" }, // ✅ new field
//   paragraph: { type: String },
//   image: { type: String },
//   imageTitle: { type: String },
//   imageAltText: { type: String },
//   order: { type: Number, default: 0 }
// });

// const fareSchema = new mongoose.Schema(
//   {
//     route: { type: String, required: true }, // e.g. "Delhi to Jaipur"
//     price: { type: Number, required: true }, // starting fare
//   },
//   { _id: false }
// );

// const faqSchema = new mongoose.Schema({
//   question: { type: String, required: true },
//   answer: { type: String, required: true },
// });

// const outstationSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true }, // e.g. "Gurgaon"
//     slug: { type: String, required: true, unique: true }, // e.g. "gurgaon"
//     description: { type: String },
//     atAGlance: { type: String }, // e.g. "Gurgaon at a Glance"

//     fares: { type: [fareSchema], default: [] },

//     whyBook: {
//       type: [String],
//       default: [
//         "Doorstep pickup & drop",
//         "Transparent pricing",
//         "Trusted professional drivers",
//         "Clean & sanitized cars",
//         "24/7 support",
//       ],
//     },

//     extraInfo: {
//       type: String,
//       default:
//         "Book outstation cabs for one-way, round trip and multi-city travel with Gozo.",
//     },

//     faqs: [faqSchema],
//     // ✅ Dynamic Sections + FAQs
//     sections: [sectionSchema],

//     createdAt: { type: Date, default: Date.now },
//   },
//   { timestamps: true }
// );

// const Outstation = mongoose.model("Outstation", outstationSchema);
// export default Outstation;



import mongoose from "mongoose";

// Section Schema (for multiple content blocks, headings, images, paragraphs)
const sectionSchema = new mongoose.Schema({
  heading: { type: String }, // Text for heading
  headingType: { type: String, enum: ["h1", "h2", "h3","h4", "h5", "h6", "p"], default: "h2" }, 
  subheading: { type: String },
  paragraphAlign: { type: String, enum: ["left", "center", "right"], default: "left" }, 
  paragraph: { type: String },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 } // For sorting multiple sections
});

// Fare Schema
const fareSchema = new mongoose.Schema(
  {
    route: { type: String, required: true }, // e.g. "Delhi to Jaipur"
    price: { type: Number, required: true }, // starting fare
  },
  { _id: false }
);

// FAQ Schema
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
});

// Description Schema: Multiple description blocks for admin
const descriptionBlockSchema = new mongoose.Schema({
  title: { type: String }, // e.g. "About Gurgaon"
  content: { type: String }, // paragraph or text
  order: { type: Number, default: 0 }, // display order
}, { _id: false });

const outstationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // e.g. "Gurgaon"
    slug: { type: String, required: true, unique: true }, // e.g. "gurgaon"

    // ✅ Multiple description blocks
    descriptions: { type: [descriptionBlockSchema], default: [] },

    atAGlance: { type: String }, // e.g. "Gurgaon at a Glance"

    fares: { type: [fareSchema], default: [] },

    whyBook: {
      type: [String],
      default: [
        "Doorstep pickup & drop",
        "Transparent pricing",
        "Trusted professional drivers",
        "Clean & sanitized cars",
        "24/7 support",
      ],
    },

    extraInfo: {
      type: String,
      default: "Book outstation cabs for one-way, round trip and multi-city travel with Gozo.",
    },

    faqs: [faqSchema],
    sections: [sectionSchema], // ✅ Dynamic Sections (images, headings, paragraphs)

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Outstation = mongoose.model("Outstation", outstationSchema);
export default Outstation;

