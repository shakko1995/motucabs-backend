import axios from "axios";
import Location from "../models/location.model.js";

export const searchLocation = async (req, res) => {
  try {
    const { query } = req.query;

    // 1. Check DB
    const existing = await Location.find({ address: { $regex: query, $options: "i" } });
    if (existing.length > 0) return res.json({ source: "db", results: existing });

    // 2. MapTiler API Call
    const response = await axios.get(
      `https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json?key=${process.env.MAPTILER_API_KEY}`
    );

    const results = response.data.features.map((f) => ({
      address: f.place_name || f.place_name_en || f.text,
      lat: f.center[1],
      lng: f.center[0]
    }));

    // 3. Save to DB for caching
    if (results.length > 0) await Location.insertMany(results);

    res.json({ source: "maptiler", results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add Location Manually (POST)
export const addLocation = async (req, res) => {
  try {
    const { address, lat, lng } = req.body;

    if (!address || !lat || !lng) {
      return res.status(400).json({ message: "address, lat & lng are required" });
    }

    // Check if already exists
    const exists = await Location.findOne({ address });
    if (exists) {
      return res.status(409).json({ message: "Location already exists", location: exists });
    }

    const newLocation = await Location.create({ address, lat, lng });

    return res.status(201).json({
      message: "Location added successfully",
      location: newLocation
    });
  } catch (err) {
    console.error("❌ Add Location Error:", err.message);
    res.status(500).json({ message: "Failed to add location", error: err.message });
  }
};


//Search Airport
export const searchAirports = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query || query.length < 2) return res.json([]);

    const airports = await Location.find({
      type: "airport",
      $or: [
        { address: { $regex: query, $options: "i" } },
        { city: { $regex: query, $options: "i" } },
        { code: { $regex: query, $options: "i" } }
      ]
    }).limit(10);

    res.json(airports);
  } catch (err) {
    console.error("Airport Search Error:", err.message);
    next(err);
  }
};

