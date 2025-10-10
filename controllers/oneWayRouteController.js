import OneWayRoute from "../models/OneWayRoute.js";
import slugify from "slugify";
import { v2 as cloudinary } from 'cloudinary';

// Helper function to generate a slug
const generateSlug = (from, to) => {
  return slugify(`${from}-to-${to}`, { lower: true, strict: true });
};

// --- Get All One-Way Routes ---
export const getAllOneWayRoutes = async (req, res) => {
  try {
    const routes = await OneWayRoute.find().sort({ fromCity: 1, toCity: 1 });
    res.status(200).json(routes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch one-way routes", error: error.message });
  }
};

// --- Get Single One-Way Route by Slug ---
export const getOneWayRouteBySlug = async (req, res) => {
  try {
    const route = await OneWayRoute.findOne({ slug: req.params.slug });
    if (!route) return res.status(404).json({ message: "One-way route not found" });
    res.status(200).json(route);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch route", error: error.message });
  }
};

// --- Create One-Way Route ---
export const createOneWayRoute = async (req, res) => {
  try {
    const { fromCity, toCity, distance, duration, description, fares, faqs, sections } = req.body;

    if (!fromCity || !toCity) {
      return res.status(400).json({ message: "From and To cities are required" });
    }

    const slug = generateSlug(fromCity, toCity);
    const existingRoute = await OneWayRoute.findOne({ slug });
    if (existingRoute) {
      return res.status(409).json({ message: "This one-way route already exists" });
    }

    const newRoute = await OneWayRoute.create({
      fromCity,
      toCity,
      slug,
      distance,
      duration,
      description,
      fares: fares ? JSON.parse(fares) : [],
      faqs: faqs ? JSON.parse(faqs) : [],
      sections: sections ? JSON.parse(sections) : []
    });

    res.status(201).json(newRoute);
  } catch (error) {
    res.status(500).json({ message: "Failed to create one-way route", error: error.message });
  }
};

// --- Update One-Way Route ---
export const updateOneWayRoute = async (req, res) => {
  try {
    const { fromCity, toCity, distance, duration, description, fares, faqs, sections } = req.body;

    const updateData = {
      distance,
      duration,
      description,
      fares: fares ? JSON.parse(fares) : undefined,
      faqs: faqs ? JSON.parse(faqs) : undefined,
      sections: sections ? JSON.parse(sections) : undefined
    };

    if (fromCity && toCity) {
      updateData.fromCity = fromCity;
      updateData.toCity = toCity;
      updateData.slug = generateSlug(fromCity, toCity);
    }
    
    // This removes any keys that are undefined so you don't overwrite existing data with nothing
    Object.keys(updateData).forEach(key => updateData[key] === undefined && delete updateData[key]);

    const updatedRoute = await OneWayRoute.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true, runValidators: true }
    );

    if (!updatedRoute) return res.status(404).json({ message: "Route not found" });

    res.status(200).json(updatedRoute);
  } catch (error) {
    res.status(500).json({ message: "Failed to update one-way route", error: error.message });
  }
};

// --- Delete One-Way Route ---
export const deleteOneWayRoute = async (req, res) => {
  try {
    const deletedRoute = await OneWayRoute.findByIdAndDelete(req.params.id);
    if (!deletedRoute) return res.status(404).json({ message: "Route not found" });
    res.status(200).json({ message: "Route deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete one-way route", error: error.message });
  }
};


/**
 * @desc    Get all one-way routes, grouped by the starting city
 * @route   GET /api/one-way-routes/grouped
 * @access  Public
 */
export const getGroupedOneWayRoutes = async (req, res, next) => {
  try {
    const groupedRoutes = await OneWayRoute.aggregate([
      // Stage 1: Group all documents by the 'fromCity' field
      {
        $group: {
          _id: '$fromCity', // The field to group by (e.g., "Agra")
          routes: { 
            // Create a 'routes' array for each group
            $push: { 
              // Add an object with these fields for each route in the group
              toCity: '$toCity',
              price: '$price',
            } 
          }
        }
      },
      // Stage 2: Sort the final groups alphabetically by city name
      {
        $sort: { _id: 1 } // 1 for ascending order
      }
    ]);
    
    res.status(200).json(groupedRoutes);
  } catch (error) {
    next(error);
  }
};