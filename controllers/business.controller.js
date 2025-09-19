import Business from "../models/business.model.js";


// Create Business
export const createBusiness = async (req, res, next) => {
  try {
    const { companyName, firstName, lastName, email, phone, state, city } = req.body;

    // validation
    if (!companyName || !firstName || !lastName || !email || !phone || !state || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const business = await Business.create({
      companyName,
      firstName,
      lastName,
      email,
      phone,
      state,
      city,
    });

    res.status(201).json({
      message: "Business registered successfully",
      data: business,
    });
  } catch (error) {
    next(error);
  }
};


// Get Business
export const getBusinesses = async (req, res, next) => {
  try {
    const businesses = await Business.find();
    res.json({ data: businesses });
  } catch (error) {
    next(error);
  }
};
