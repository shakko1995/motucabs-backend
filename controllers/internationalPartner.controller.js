import InternationalPartner from "../models/internationalPartner.model.js";

// Handle new international partner application submission
export const createPartnerApplication = async (req, res, next) => {
  try {
    const { fullName, companyName, email, phone, country, message } = req.body;

    // Validation
    if (!fullName || !companyName || !email || !phone || !country) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }

    // Check if an application with the same email already exists
    const existingApplication = await InternationalPartner.findOne({ email });
    if (existingApplication) {
        return res.status(409).json({ message: "An application with this email already exists." });
    }

    const newApplication = await InternationalPartner.create({
      fullName,
      companyName,
      email,
      phone,
      country,
      message,
    });

    res.status(201).json({
      message: "Application submitted successfully! Our partnerships team will contact you shortly.",
      data: newApplication,
    });
  } catch (error) {
    next(error);
  }
};

// Function for admin to get all international partner applications
export const getPartnerApplications = async (req, res, next) => {
  try {
    const applications = await InternationalPartner.find().sort({ createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (error) {
    next(error);
  }
};