import OneWayRoute from "../models/OneWayRoute.js";
import slugify from "slugify";
import xlsx from 'xlsx'; // Import the xlsx library

// Helper function to generate a slug
const generateSlug = (from, to) => {
  return slugify(`${from}-to-${to}`, { lower: true, strict: true });
};

// --- NEW FUNCTION TO HANDLE EXCEL UPLOAD ---
export const uploadRoutesFromSheet = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No Excel file uploaded." });
  }

  try {
    // 1. Read the uploaded file buffer
    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    if (jsonData.length === 0) {
      return res.status(400).json({ message: "Excel sheet is empty or invalid." });
    }

    // 2. Prepare the data for the database
    const routesToSeed = jsonData.map(row => {
      // Check for required columns
      if (!row.fromCity || !row.toCity) {
        return null; // Skip invalid rows
      }
      return {
        fromCity: String(row.fromCity).trim(),
        toCity: String(row.toCity).trim(),
        slug: generateSlug(String(row.fromCity).trim(), String(row.toCity).trim()),
        // You can add default values for other fields if needed
        distance: row.distance || 0,
        duration: row.duration || 'N/A',
        description: row.description || '',
        fares: [],
        faqs: [],
        sections: [],
      };
    }).filter(Boolean); // Filter out any null (invalid) rows

    // 3. Delete all existing routes and insert the new ones
    await OneWayRoute.deleteMany({});
    await OneWayRoute.insertMany(routesToSeed);

    res.status(201).json({
      message: `${routesToSeed.length} routes have been successfully imported.`,
    });

  } catch (error) {
    // Handle potential duplicate slug errors
    if (error.code === 11000) {
      return res.status(409).json({ message: "Upload failed due to duplicate routes in the Excel file.", error: error.message });
    }
    res.status(500).json({ message: "Failed to process the Excel file.", error: error.message });
  }
};


// --- Your existing functions remain the same ---

export const getAllOneWayRoutes = async (req, res) => {
  try {
    const routes = await OneWayRoute.find().sort({ fromCity: 1, toCity: 1 });
    res.status(200).json(routes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch one-way routes", error: error.message });
  }
};

export const getOneWayRouteBySlug = async (req, res) => {
  try {
    const route = await OneWayRoute.findOne({ slug: req.params.slug });
    if (!route) return res.status(404).json({ message: "One-way route not found" });
    res.status(200).json(route);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch route", error: error.message });
  }
};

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

export const deleteOneWayRoute = async (req, res) => {
  try {
    const deletedRoute = await OneWayRoute.findByIdAndDelete(req.params.id);
    if (!deletedRoute) return res.status(404).json({ message: "Route not found" });
    res.status(200).json({ message: "Route deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete one-way route", error: error.message });
  }
};

export const getGroupedOneWayRoutes = async (req, res, next) => {
  try {
    const groupedRoutes = await OneWayRoute.aggregate([
      {
        $group: {
          _id: '$fromCity', 
          routes: { 
            $push: { 
              // --- THIS IS THE UPDATE ---
              toCity: '$toCity',
              slug: '$slug' // Add the slug here
            } 
          }
        }
      },
      {
        $sort: { _id: 1 } 
      }
    ]);
    
    res.status(200).json(groupedRoutes);
  } catch (error) {
    next(error);
  }
};