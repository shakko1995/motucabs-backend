import TravelAgent from "../models/travelAgent.model.js";

// Handle new travel agent application submission
export const createTravelAgentApplication = async (req, res, next) => {
  try {
    const { firstName, lastName, companyName, email, phone, website, city, State } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !phone || !city || !State) {
      return res.status(400).json({ message: "Name, Company Name, Email, and Phone are required fields." });
    }

    // Check if an agent with the same email already applied
    const existingAgent = await TravelAgent.findOne({ email });
    if (existingAgent) {
        return res.status(409).json({ message: "An application with this email already exists." });
    }

    const newApplication = await TravelAgent.create({
      firstName,
      lastName,
      companyName,
      email,
      phone,
      website,
      city,
      State
    });

    res.status(201).json({
      message: "Application submitted successfully! Our team will get in touch with you.",
      data: newApplication,
    });
  } catch (error) {
    next(error);
  }
};

// Function for admin to get all travel agent applications
export const getTravelAgentApplications = async (req, res, next) => {
  try {
    const applications = await TravelAgent.find().sort({ createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (error) {
    next(error);
  }
};