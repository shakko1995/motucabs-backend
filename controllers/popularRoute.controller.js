// SiteMap Popular Route Controller


import PopularRoute from "../models/popularRoute.model.js";
import slugify from "slugify";

// ✅ Generate slug helper
const generateSlug = (from, to) =>
  slugify(`${from}-${to}`, { lower: true, strict: true });

/**
 * @desc    Get all popular routes
 * @route   GET /api/popular-routes
 */
export const getAllPopularRoutes = async (req, res) => {
  try {
    const routes = await PopularRoute.find().sort({ createdAt: -1 });
    res.status(200).json(routes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch popular routes", error: error.message });
  }
};

/**
 * @desc    Get single popular route by slug
 * @route   GET /api/popular-routes/:slug
 */
export const getPopularRouteBySlug = async (req, res) => {
  try {
    const route = await PopularRoute.findOne({ slug: req.params.slug });
    if (!route) return res.status(404).json({ message: "Popular route not found" });

    res.status(200).json(route);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch route", error: error.message });
  }
};

/**
 * @desc    Create a new popular route
 * @route   POST /api/popular-routes
 */
export const createPopularRoute = async (req, res) => {
  try {
    const { from, to, tripType, distance, duration } = req.body;

    if (!from || !to) {
      return res.status(400).json({ message: "From and To are required" });
    }

    const slug = generateSlug(from, to);

    // Check if route already exists
    const existingRoute = await PopularRoute.findOne({ slug });
    if (existingRoute) {
      return res.status(400).json({ message: "This route already exists" });
    }

    const newRoute = await PopularRoute.create({
      from,
      to,
      slug,
      tripType,
      distance,
      duration,
    });

    res.status(201).json(newRoute);
  } catch (error) {
    res.status(500).json({ message: "Failed to create route", error: error.message });
  }
};

/**
 * @desc    Update popular route
 * @route   PUT /api/popular-routes/:id
 */
export const updatePopularRoute = async (req, res) => {
  try {
    const { from, to } = req.body;

    // If from or to are updated, regenerate slug
    if (from && to) {
      req.body.slug = generateSlug(from, to);
    }

    const updatedRoute = await PopularRoute.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedRoute) {
      return res.status(404).json({ message: "Route not found" });
    }

    res.status(200).json(updatedRoute);
  } catch (error) {
    res.status(500).json({ message: "Failed to update route", error: error.message });
  }
};

/**
 * @desc    Delete popular route
 * @route   DELETE /api/popular-routes/:id
 */
export const deletePopularRoute = async (req, res) => {
  try {
    const deletedRoute = await PopularRoute.findByIdAndDelete(req.params.id);

    if (!deletedRoute) {
      return res.status(404).json({ message: "Route not found" });
    }

    res.status(200).json({ message: "Route deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete route", error: error.message });
  }
};
