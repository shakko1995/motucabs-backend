import RentalPackage from "../models/RentalPackage.js";

// ✅ Add Rental Package (Admin Only)
export const createRentalPackage = async (req, res) => {
  try {
    const {
      uptoHour,
      state,
      uptoKm,
      packageRate,
      ac,
      seater,
      vehicleType,
      advanceAmount,
      rates
    } = req.body;

    // Validation
    if (!uptoHour || !state || !uptoKm || !packageRate || !vehicleType || !advanceAmount || !rates) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newPackage = await RentalPackage.create({
      uptoHour,
      state,
      uptoKm,
      packageRate,
      ac,
      seater,
      vehicleType,
      advanceAmount,
      rates
    });

    res.status(201).json({ success: true, data: newPackage });
  } catch (err) {
    console.error("Create Rental Package Error:", err);
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  }
};

// ✅ Get All Packages (Frontend & Admin Both)
export const getAllRentalPackages = async (req, res) => {
  try {
    const packages = await RentalPackage.find();
    res.status(200).json({ success: true, data: packages });
  } catch (err) {
    console.error("Get Rental Packages Error:", err);
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  }
};

// ✅ Get Packages by State & VehicleType (Frontend Filter)
export const getRentalPackagesByFilter = async (req, res) => {
  try {
    const { state, vehicleType } = req.query;
    const filter = {};
    if (state) filter.state = state;
    if (vehicleType) filter.vehicleType = vehicleType;

    const packages = await RentalPackage.find(filter);
    res.status(200).json({ success: true, data: packages });
  } catch (err) {
    console.error("Get Filtered Rental Packages Error:", err);
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  }
};

// ✅ Update Package (Admin)
export const updateRentalPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPackage = await RentalPackage.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedPackage) {
      return res.status(404).json({ success: false, message: "Package not found" });
    }

    res.status(200).json({ success: true, data: updatedPackage });
  } catch (err) {
    console.error("Update Rental Package Error:", err);
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  }
};

// ✅ Delete Package (Admin)
export const deleteRentalPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPackage = await RentalPackage.findByIdAndDelete(id);

    if (!deletedPackage) {
      return res.status(404).json({ success: false, message: "Package not found" });
    }

    res.status(200).json({ success: true, message: "Package deleted successfully" });
  } catch (err) {
    console.error("Delete Rental Package Error:", err);
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  }
};
