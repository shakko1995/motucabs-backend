import OutstationPackage from "../models/outstationPackage.model.js";

// ✅ Create Package (Admin Only)
export const createOutstationPackage = async (req, res) => {
  try {
    const packageData = await OutstationPackage.create(req.body);
    res.status(201).json({ success: true, data: packageData });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ✅ Get All Packages
export const getAllOutstationPackages = async (req, res) => {
  try {
    const packages = await OutstationPackage.find();
    res.json({ success: true, data: packages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get by State & Vehicle Type
export const filterOutstationPackages = async (req, res) => {
  try {
    const { state, vehicleType, ac } = req.query;
    const filter = {};

    if (state) filter.state = state;
    if (vehicleType) filter.vehicleType = vehicleType;
    if (ac !== undefined) filter.ac = ac === "true"; // convert string to boolean

    const packages = await OutstationPackage.find(filter);
    res.json({ success: true, data: packages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Update Package (Admin Only)
export const updateOutstationPackage = async (req, res) => {
  try {
    const packageData = await OutstationPackage.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, data: packageData });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ✅ Delete Package (Admin Only)
export const deleteOutstationPackage = async (req, res) => {
  try {
    await OutstationPackage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Outstation package deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
