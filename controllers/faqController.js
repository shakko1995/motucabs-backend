import FAQCategory from "../models/FAQModel.js";

// Create a new FAQ category
export const createCategory = async (req, res) => {
    try {
        const { name } = req.body;
        const existing = await FAQCategory.findOne({ name });
        if (existing) return res.status(400).json({ success: false, message: "Category already exists" });

        const category = new FAQCategory({ name });
        await category.save();
        res.status(201).json({ success: true, category });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Add a new FAQ to a category
export const addFAQ = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const { question, answer } = req.body;

        const category = await FAQCategory.findById(categoryId);
        if (!category) return res.status(404).json({ success: false, message: "Category not found" });

        category.faqs.push({ question, answer });
        await category.save();

        res.status(201).json({ success: true, faqs: category.faqs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update a FAQ
export const updateFAQ = async (req, res) => {
    try {
        const { categoryId, faqId } = req.params;
        const { question, answer } = req.body;

        const category = await FAQCategory.findById(categoryId);
        if (!category) return res.status(404).json({ success: false, message: "Category not found" });

        const faq = category.faqs.id(faqId);
        if (!faq) return res.status(404).json({ success: false, message: "FAQ not found" });

        faq.question = question || faq.question;
        faq.answer = answer || faq.answer;

        await category.save();
        res.json({ success: true, faq });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete a FAQ
export const deleteFAQ = async (req, res) => {
    try {
        const { categoryId, faqId } = req.params;

        const category = await FAQCategory.findByIdAndUpdate(
            categoryId,
            {
                $pull: { faqs: { _id: faqId } } // The $pull operator removes from an array
            },
            { new: true } // Return the updated document
        );

        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }

        res.json({ success: true, message: "FAQ deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all categories with FAQs
export const getAllCategories = async (req, res) => {
    try {
        const categories = await FAQCategory.find();
        res.json({ success: true, categories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
