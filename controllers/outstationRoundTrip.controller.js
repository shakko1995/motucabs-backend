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

    // console.log('📥 Query Params:', { car, state, fuelType, pickupDate, dropDate });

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

    // console.log('📅 Calculated Days:', noOfDays);

    const filter = {};
    
    // FIXED: Proper regex creation
    if (state) {
      const trimmedState = state.trim();
      filter.state = new RegExp(`^${trimmedState}$`, 'i');
    }
    
    if (car) filter.car = car;
    if (fuelType) filter.fuelType = fuelType;
    if (seater) filter.seater = Number(seater);
    if (ac === "true") filter.ac = true;
    if (ac === "false") filter.ac = false;
    if (noOfDays) filter.noOfDays = { $gte: noOfDays };

    // console.log('🔍 MongoDB Filter:', filter);

    const packages = await OutstationRoundTrip.find(filter);
    // console.log('✅ Filtered packages:', packages.length);

    res.status(200).json({ success: true, data: packages });
  } catch (err) {
    console.error('❌ Error:', err);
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
