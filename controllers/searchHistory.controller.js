
import SearchHistory from "../models/searchHistory.model.js";



// Save Search History
export const saveSearchHistory = async (req, res, next) => {
  try {
    const { query, type, tab, resultsCount } = req.body;
    const userId = req.user ? req.user._id : null; 
    const history = await SearchHistory.create({
      userId,
      query,
      type,
      tab,
      resultsCount,
    });

    res.status(201).json({ success: true, data: history });
  } catch (err) {
    next(err);
  }
};

// Get All Search History (Admin Only)

export const getSearchHistory = async (req, res, next) => {
  try {
    const history = await SearchHistory.find().populate("userId", "name email").sort({ createdAt: -1 });
    res.json({ success: true, data: history });
  } catch (err) {
    next(err);
  }
};
