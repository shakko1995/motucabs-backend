import mongoose from "mongoose";

// Individual FAQ schema
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// FAQ Category schema
const faqCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // Admin-defined category name
  faqs: [faqSchema], // Array of FAQs under this category
  createdAt: { type: Date, default: Date.now },
});

// Export the model
export default mongoose.model("FAQCategory", faqCategorySchema);
