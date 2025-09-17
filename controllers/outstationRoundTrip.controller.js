// controllers/outstationRoundTrip.controller.js
import OutstationRoundTrip from "../models/outstationRoundTrip.model.js";

// ✅ Create Package (Admin Only)
export const createOutstationRoundTrip = async (req, res) => {
  try {
    const packageData = await OutstationRoundTrip.create(req.body);
    res.status(201).json({ success: true, data: packageData });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ✅ Get Packages (Filtered by car/state/fuelType/days)
export const getOutstationPackages = async (req, res) => {
  try {
    const { car, state, fuelType, pickupDate, dropDate, seater, ac } = req.query;

    let noOfDays = null;
    if (pickupDate && dropDate) {
      const start = new Date(pickupDate);
      const end = new Date(dropDate);

      if (isNaN(start) || isNaN(end)) {
        return res.status(400).json({ success: false, message: "Invalid dates" });
      }

      const diffTime = Math.abs(end - start);
      noOfDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }

    const filter = {};
    if (car) filter.car = car;
    if (state) filter.state = state;
    if (fuelType) filter.fuelType = fuelType;
    if (seater) filter.seater = Number(seater);
    if (ac !== undefined) filter.ac = ac === "true";
    if (noOfDays) filter.noOfDays = noOfDays;

    const packages = await OutstationRoundTrip.find(filter);

    if (!packages.length) {
      return res.status(404).json({ success: false, message: "No package found" });
    }

    res.status(200).json({ success: true, data: packages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Update Package (Admin)
export const updateOutstationPackage = async (req, res) => {
  try {
    const packageData = await OutstationRoundTrip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!packageData) {
      return res.status(404).json({ success: false, message: "Package not found" });
    }

    res.status(200).json({ success: true, data: packageData });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ✅ Delete Package (Admin)
export const deleteOutstationPackage = async (req, res) => {
  try {
    const deleted = await OutstationRoundTrip.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Package not found" });
    }

    res.status(200).json({ success: true, message: "Package deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
