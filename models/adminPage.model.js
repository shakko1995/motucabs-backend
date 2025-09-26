



import mongoose from "mongoose";

// ✅ Section Schema (for multiple content blocks)
const sectionSchema = new mongoose.Schema({
  heading: { type: String }, // Text for heading
  headingType: { type: String, enum: ["h1", "h2", "h3","h4", "h5", "h6", "p"], default: "h2" }, // ✅ admin decides alignment
  subheading: { type: String },
  paragraphAlign: { type: String, enum: ["left", "center", "right"], default: "left" }, // ✅ new field
  paragraph: { type: String },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  order: { type: Number, default: 0 }
});

// ✅ FAQ Schema
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true }
});

const adminPageSchema = new mongoose.Schema(
  {
    // ✅ Page Info
    title: { type: String, required: true },
    subtitle: { type: String },
    slug: { type: String, required: true, unique: true },

    // ✅ Category for Sitemap filtering
    category: {
      type: String,
      enum: ["Outstation", "Rental", "Airport", "Drivers", "Locals", "Other"],
      required: true,
    },

    // ✅ SEO Meta Tags
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    metaRobots: { type: String, default: "index, follow" },

    // ✅ Social Sharing / OG
    metaOgTitle: String,
    metaOgDescription: String,
    metaOgImage: String,

    // ✅ Banner Image
    bannerImage: String,
    bannerAltText: String,
    bannerTitle: String,
    bannerAlign: { type: String, enum: ["left", "center", "right"], default: "center" },


    // ✅ Dynamic Sections + FAQs
    sections: [sectionSchema],
    faqs: [faqSchema],

    // ✅ Status
    isPublished: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("AdminPage", adminPageSchema);

