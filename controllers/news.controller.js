import News from "../models/news.model.js";

// ✅ Create a new news article (Admin Only)
export const createNewsArticle = async (req, res, next) => {
  try {
    const { title, summary, externalLink, publicationDate } = req.body;

    // Validation
    if (!title || !summary || !externalLink || !publicationDate) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const newArticle = await News.create({
      title,
      summary,
      externalLink,
      publicationDate
    });

    res.status(201).json({
      success: true,
      message: "News article created successfully!",
      data: newArticle,
    });
  } catch (error) {
    next(error);
  }
};

// ✅ Get all news articles (Public)
export const getAllNews = async (req, res, next) => {
  try {
    const articles = await News.find().sort({ publicationDate: -1 }); // Show newest first
    res.json({ success: true, data: articles });
  } catch (error) {
    next(error);
  }
};

// ✅ Get a single news article by ID (Admin use for editing)
export const getNewsById = async (req, res, next) => {
    try {
        const article = await News.findById(req.params.id);
        if (!article) {
            return res.status(404).json({ success: false, message: 'Article not found' });
        }
        res.json({ success: true, data: article });
    } catch (error) {
        next(error);
    }
};

// ✅ Update a news article (Admin Only)
export const updateNewsArticle = async (req, res, next) => {
    try {
        const updatedArticle = await News.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedArticle) {
            return res.status(404).json({ success: false, message: 'Article not found' });
        }
        res.json({ success: true, message: 'Article updated successfully!', data: updatedArticle });
    } catch (error) {
        next(error);
    }
};

// ✅ Delete a news article (Admin Only)
export const deleteNewsArticle = async (req, res, next) => {
    try {
        const deletedArticle = await News.findByIdAndDelete(req.params.id);
        if (!deletedArticle) {
            return res.status(404).json({ success: false, message: 'Article not found' });
        }
        res.json({ success: true, message: 'Article deleted successfully!' });
    } catch (error) {
        next(error);
    }
};