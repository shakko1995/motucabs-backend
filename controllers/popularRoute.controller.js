import PopularRoute from "../models/popularRoute.model.js";
import slugify from "slugify";
import cloudinary from "../config/cloudinary.js";

// Helper: generate slug
const generateSlug = (from, to) =>
  slugify(`${from}-${to}`, { lower: true, strict: true });

// --- Get All Routes ---
export const getAllPopularRoutes = async (req, res) => {
  try {
    const routes = await PopularRoute.find().sort({ createdAt: -1 });
    res.status(200).json(routes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch popular routes", error: error.message });
  }
};

// --- Get Single Route ---
export const getPopularRouteBySlug = async (req, res) => {
  try {
    const route = await PopularRoute.findOne({ slug: req.params.slug });
    if (!route) return res.status(404).json({ message: "Popular route not found" });
    res.status(200).json(route);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch route", error: error.message });
  }
};

// --- Create Route ---
export const createPopularRoute = async (req, res) => {
  try {
    const { from, to, tripType, distance, duration, descriptions, fares, faqs, sections } = req.body;

    if (!from || !to) return res.status(400).json({ message: "From and To are required" });

    const slug = generateSlug(from, to);

    const existingRoute = await PopularRoute.findOne({ slug });
    if (existingRoute) return res.status(400).json({ message: "This route already exists" });

    // --- Handle section images ---
    let parsedSections = sections ? JSON.parse(sections) : [];
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const uploaded = await cloudinary.uploader.upload_stream({ resource_type: 'image' }, (err, result) => {
          if (err) throw err;
          parsedSections[i].image = result.secure_url;
        }).end(file.buffer);
      }
    }

    const newRoute = await PopularRoute.create({
      from,
      to,
      slug,
      tripType,
      distance,
      duration,
      descriptions: descriptions ? JSON.parse(descriptions) : [],
      fares: fares ? JSON.parse(fares) : [],
      faqs: faqs ? JSON.parse(faqs) : [],
      sections: parsedSections
    });

    res.status(201).json(newRoute);

  } catch (error) {
    res.status(500).json({ message: "Failed to create route", error: error.message });
  }
};

// --- Update Route ---
export const updatePopularRoute = async (req, res) => {
  try {
    const { from, to, tripType, distance, duration, descriptions, fares, faqs, sections } = req.body;

    const updateData = {
      tripType,
      distance,
      duration,
      descriptions: descriptions ? JSON.parse(descriptions) : [],
      fares: fares ? JSON.parse(fares) : [],
      faqs: faqs ? JSON.parse(faqs) : [],
      sections: sections ? JSON.parse(sections) : []
    };

    if (from && to) {
      updateData.from = from;
      updateData.to = to;
      updateData.slug = generateSlug(from, to);
    }

    // --- Handle section images ---
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const uploaded = await cloudinary.uploader.upload_stream({ resource_type: 'image' }, (err, result) => {
          if (err) throw err;
          updateData.sections[i].image = result.secure_url;
        }).end(file.buffer);
      }
    }

    const updatedRoute = await PopularRoute.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

    if (!updatedRoute) return res.status(404).json({ message: "Route not found" });

    res.status(200).json(updatedRoute);
  } catch (error) {
    res.status(500).json({ message: "Failed to update route", error: error.message });
  }
};

// --- Delete Route ---
export const deletePopularRoute = async (req, res) => {
  try {
    const deletedRoute = await PopularRoute.findByIdAndDelete(req.params.id);
    if (!deletedRoute) return res.status(404).json({ message: "Route not found" });
    res.status(200).json({ message: "Route deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete route", error: error.message });
  }
};
