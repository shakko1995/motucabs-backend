// const City = require("../models/City");

// // Get all cities
// const getCities = async (req, res) => {
//   try {
//     const cities = await City.find({}, "name slug"); // only send name + slug for list
//     res.json(cities);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Get single city details
// const getCityBySlug = async (req, res) => {
//   try {
//     const city = await City.findOne({ slug: req.params.slug });
//     if (!city) {
//       return res.status(404).json({ message: "City not found" });
//     }
//     res.json(city);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Add a new city
// const addCity = async (req, res) => {
//   try {
//     const { name, slug, touristPlaces, packages } = req.body;

//     const city = new City({
//       name,
//       slug,
//       touristPlaces,
//       packages,
//     });

//     const savedCity = await city.save();
//     res.status(201).json(savedCity);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // Update city
// const updateCity = async (req, res) => {
//   try {
//     const city = await City.findOneAndUpdate(
//       { slug: req.params.slug },
//       req.body,
//       { new: true }
//     );
//     if (!city) {
//       return res.status(404).json({ message: "City not found" });
//     }
//     res.json(city);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // Delete city
// const deleteCity = async (req, res) => {
//   try {
//     const city = await City.findOneAndDelete({ slug: req.params.slug });
//     if (!city) {
//       return res.status(404).json({ message: "City not found" });
//     }
//     res.json({ message: "City deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   getCities,
//   getCityBySlug,
//   addCity,
//   updateCity,
//   deleteCity,
// };

import City from "../models/City.js";

// Get all cities
export const getCities = async (req, res) => {
  try {
    const cities = await City.find({}, "name slug"); // only send name + slug
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single city details
export const getCityBySlug = async (req, res) => {
  try {
    const city = await City.findOne({ slug: req.params.slug });
    if (!city) return res.status(404).json({ message: "City not found" });
    res.json(city);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add a new city
export const addCity = async (req, res) => {
  try {
    const { name, slug, touristPlaces, packages } = req.body;

    const city = new City({ name, slug, touristPlaces, packages });
    const savedCity = await city.save();

    res.status(201).json(savedCity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update city
export const updateCity = async (req, res) => {
  try {
    const city = await City.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
    if (!city) return res.status(404).json({ message: "City not found" });
    res.json(city);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete city
export const deleteCity = async (req, res) => {
  try {
    const city = await City.findOneAndDelete({ slug: req.params.slug });
    if (!city) return res.status(404).json({ message: "City not found" });
    res.json({ message: "City deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
