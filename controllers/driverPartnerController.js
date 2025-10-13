import DriverPartner from "../models/driverPartnerModel.js";
import slugify from "slugify";
import xlsx from "xlsx";

// Helper function
const generateDriverPartnerSlug = (city) => {
  return slugify(city, { lower: true, strict: true });
};


// --- UPLOAD EXCEL SHEET ---
export const uploadDriverPartnersFromSheet = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No Excel file uploaded." });
  }

  try {
    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    if (jsonData.length === 0) {
      return res.status(400).json({ message: "Excel sheet is empty or invalid." });
    }

    const partnersToSeed = jsonData
      .map((row) => {
        if (!row.city) return null;

        const cityName = String(row.city).trim();

        return {
          city: cityName,
          slug: generateDriverPartnerSlug(cityName),
          title: row.title || `Drive with us in ${cityName}`,
          description: row.description || "",
          metaTitle: row.metaTitle || `Driver Partner in ${cityName}`,
          metaDescription: row.metaDescription || `Join as a driver partner in ${cityName}`,
          fleets: [],
          faqs: [],
          sections: [],
        };
      })
      .filter(Boolean);

    await DriverPartner.deleteMany({});
    await DriverPartner.insertMany(partnersToSeed);

    res.status(201).json({
      message: `${partnersToSeed.length} driver partner entries imported successfully.`,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "Duplicate cities found in Excel.", error: error.message });
    }
    res.status(500).json({ message: "Failed to process Excel file.", error: error.message });
  }
};

// --- GET ALL ---
export const getAllDriverPartners = async (req, res) => {
  try {
    const partners = await DriverPartner.find().sort({ city: 1 });
    res.status(200).json(partners);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch driver partners", error: error.message });
  }
};

// --- GET BY SLUG ---
export const getDriverPartnerBySlug = async (req, res) => {
  try {
    const partner = await DriverPartner.findOne({ slug: req.params.slug });
    if (!partner) return res.status(404).json({ message: "Driver partner not found" });
    res.status(200).json(partner);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch driver partner", error: error.message });
  }
};


// --- CREATE ---
export const createDriverPartner = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, fleets, faqs, sections } = req.body;

    if (!city) return res.status(400).json({ message: "City name is required" });

    const slug = generateDriverPartnerSlug(city);
    const existing = await DriverPartner.findOne({ slug });
    if (existing) {
      return res.status(409).json({ message: "This driver-partner city already exists" });
    }

    const newPartner = await DriverPartner.create({
      city,
      slug,
      title,
      description,
      metaTitle,
      metaDescription,
      fleets: fleets ? JSON.parse(fleets) : [],
      faqs: faqs ? JSON.parse(faqs) : [],
      sections: sections ? JSON.parse(sections) : [],
    });

    res.status(201).json(newPartner);
  } catch (error) {
    res.status(500).json({ message: "Failed to create driver partner", error: error.message });
  }
};

// --- UPDATE ---
export const updateDriverPartner = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, fleets, faqs, sections } = req.body;

    const updateData = {
      title,
      description,
      metaTitle,
      metaDescription,
      fleets: fleets ? JSON.parse(fleets) : undefined,
      faqs: faqs ? JSON.parse(faqs) : undefined,
      sections: sections ? JSON.parse(sections) : undefined,
    };

    if (city) {
      updateData.city = city;
      updateData.slug = generateDriverPartnerSlug(city);
    }

    Object.keys(updateData).forEach((key) => updateData[key] === undefined && delete updateData[key]);

    const updated = await DriverPartner.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "Driver partner not found" });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update driver partner", error: error.message });
  }
};

// --- DELETE ---
export const deleteDriverPartner = async (req, res) => {
  try {
    const deleted = await DriverPartner.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Driver partner not found" });
    res.status(200).json({ message: "Driver partner deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete driver partner", error: error.message });
  }
};

// --- GROUPED (for sitemap) ---
export const getGroupedDriverPartners = async (req, res, next) => {
  try {
    const grouped = await DriverPartner.find({}, { city: 1, slug: 1 }).sort({ city: 1 });
    res.status(200).json(grouped);
  } catch (error) {
    next(error);
  }
};
