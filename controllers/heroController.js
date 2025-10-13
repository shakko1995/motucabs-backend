import HeroModel from "../models/HeroModel.js";

// Create a new form submission
export const submitHeroForm = async (req, res) => {
  try {
    const { city, pincode, carType, noOfCars, name, phone, email } = req.body;

    const newHero = new HeroModel({
      city,
      pincode,
      carType,
      noOfCars,
      name,
      phone,
      email,
    });

    await newHero.save();
    res.status(201).json({ message: "Form submitted successfully", data: newHero });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all submissions (for admin)
export const getAllHeroForms = async (req, res) => {
  try {
    const submissions = await HeroModel.find().sort({ createdAt: -1 });
    res.status(200).json(submissions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
