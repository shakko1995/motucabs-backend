// SiteMap Rental Controller
// controllers/carRentalController.js
import CarRental from "../models/carRentalModel.js";

// ✅ Get all rentals
export const getCarRentals = async (req, res) => {
  try {
    const rentals = await CarRental.find();
    res.json(rentals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get rental by slug
export const getCarRentalBySlug = async (req, res) => {
  try {
    const rental = await CarRental.findOne({ slug: req.params.slug });
    if (!rental) return res.status(404).json({ message: "Rental not found" });
    res.json(rental);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Add new rental
export const addCarRental = async (req, res) => {
  try {
    const rental = new CarRental(req.body);
    await rental.save();
    res.status(201).json(rental);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Update rental
export const updateCarRental = async (req, res) => {
  try {
    const rental = await CarRental.findOneAndUpdate(
      { slug: req.params.slug },
      req.body,
      { new: true }
    );
    if (!rental) return res.status(404).json({ message: "Rental not found" });
    res.json(rental);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete rental
export const deleteCarRental = async (req, res) => {
  try {
    const rental = await CarRental.findOneAndDelete({ slug: req.params.slug });
    if (!rental) return res.status(404).json({ message: "Rental not found" });
    res.json({ message: "Rental deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
