import AirportPackage from "../models/airportPackage.model.js";

// ✅ Create Package (Admin Only)
export const createAirportPackage = async (req, res) => {
  try {
    const pkg = await AirportPackage.create(req.body);
    res.status(201).json({ success: true, data: pkg });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ✅ Get All Packages
export const getAllAirportPackages = async (req, res) => {
  try {
    const pkgs = await AirportPackage.find();
    res.json({ success: true, data: pkgs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Filter Packages (Based on State/Vehicle/Seater)
export const filterAirportPackages = async (req, res) => {
  try {
    const { state, vehicleType, seater, ac } = req.query;
    const filter = {};

    if (state) filter.state = state;
    if (vehicleType) filter.vehicleType = vehicleType;
    if (seater) filter.seater = seater;
    if (ac !== undefined) filter.ac = ac === "true";

    const pkgs = await AirportPackage.find(filter);
    res.json({ success: true, data: pkgs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Update Package (Admin Only)
export const updateAirportPackage = async (req, res) => {
  try {
    const pkg = await AirportPackage.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: pkg });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ✅ Delete Package (Admin Only)
export const deleteAirportPackage = async (req, res) => {
  try {
    await AirportPackage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Airport Package deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
