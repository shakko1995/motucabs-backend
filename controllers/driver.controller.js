import DriverApplication from "../models/driver.model.js";

// Handle new driver application submission
export const createDriverApplication = async (req, res, next) => {
  try {
    const { firstName, lastName, phone, email, city, driverLicenseNumber } = req.body;

    // Validation
    if (!firstName || !lastName || !phone || !email || !city || !driverLicenseNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if a driver with the same email or license already applied
    const existingApplication = await DriverApplication.findOne({ 
        $or: [{ email }, { driverLicenseNumber }] 
    });
    if (existingApplication) {
        return res.status(409).json({ message: "An application with this email or driver's license already exists." });
    }

    const newApplication = await DriverApplication.create({
      firstName,
      lastName,
      phone,
      email,
      city,
      driverLicenseNumber,
    });

    res.status(201).json({
      message: "Application submitted successfully! Our team will review it and get in touch.",
      data: newApplication,
    });
  } catch (error) {
    next(error);
  }
};

// Function for admin to get all driver applications
export const getDriverApplications = async (req, res, next) => {
  try {
    const applications = await DriverApplication.find().sort({ createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (error) {
    next(error);
  }
};