import TempoTraveller from "../models/TempoTraveller.js";
import slugify from "slugify";
import xlsx from "xlsx";

// Helper to generate SEO-friendly slug
const generateTempoTravellerSlug = (city) => {
  return slugify(city, { lower: true, strict: true });
};

// --- Excel Upload ---
export const uploadTempoTravellersFromSheet = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No Excel file uploaded." });

  try {
    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    if (jsonData.length === 0) return res.status(400).json({ message: "Excel sheet is empty or invalid." });

    const travellersToSeed = jsonData
      .map(row => {
        if (!row.city) return null;
        const cityName = String(row.city).trim();
        return {
          city: cityName,
          slug: generateTempoTravellerSlug(cityName),
          title: row.title || `Tempo Traveller Service in ${cityName}`,
          description: row.description || "",
          metaTitle: row.metaTitle || `Tempo Traveller ${cityName}`,
          metaDescription: row.metaDescription || `Book a Tempo Traveller in ${cityName}`,
          packages: [],
          faqs: [],
          sections: []
        };
      })
      .filter(Boolean);

    await TempoTraveller.deleteMany({});
    await TempoTraveller.insertMany(travellersToSeed);

    res.status(201).json({ message: `${travellersToSeed.length} tempo traveller entries imported successfully.` });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Duplicate cities found.", error: error.message });
    res.status(500).json({ message: "Failed to process Excel file.", error: error.message });
  }
};

// --- GET ALL ---
export const getAllTempoTravellers = async (req, res) => {
  try {
    const data = await TempoTraveller.find().sort({ city: 1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tempo travellers", error: error.message });
  }
};

// --- GET BY SLUG ---
export const getTempoTravellerBySlug = async (req, res) => {
  try {
    const item = await TempoTraveller.findOne({ slug: req.params.slug });
    if (!item) return res.status(404).json({ message: "Tempo traveller not found" });
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tempo traveller", error: error.message });
  }
};

// --- CREATE MANUALLY ---
export const createTempoTraveller = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, packages, faqs, sections } = req.body;
    if (!city) return res.status(400).json({ message: "City name is required" });

    const slug = generateTempoTravellerSlug(city);
    const existing = await TempoTraveller.findOne({ slug });
    if (existing) return res.status(409).json({ message: "This city already exists" });

    const newItem = await TempoTraveller.create({
      city,
      slug,
      title,
      description,
      metaTitle,
      metaDescription,
      packages: packages ? JSON.parse(packages) : [],
      faqs: faqs ? JSON.parse(faqs) : [],
      sections: sections ? JSON.parse(sections) : []
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: "Failed to create tempo traveller", error: error.message });
  }
};

// --- UPDATE ---
export const updateTempoTraveller = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, packages, faqs, sections } = req.body;
    const updateData = {
      title,
      description,
      metaTitle,
      metaDescription,
      packages: packages ? JSON.parse(packages) : undefined,
      faqs: faqs ? JSON.parse(faqs) : undefined,
      sections: sections ? JSON.parse(sections) : undefined
    };

    if (city) {
      updateData.city = city;
      updateData.slug = generateTempoTravellerSlug(city);
    }

    Object.keys(updateData).forEach(key => updateData[key] === undefined && delete updateData[key]);

    const updated = await TempoTraveller.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Tempo traveller not found" });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update tempo traveller", error: error.message });
  }
};

// --- DELETE ---
export const deleteTempoTraveller = async (req, res) => {
  try {
    const deleted = await TempoTraveller.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Tempo traveller not found" });
    res.status(200).json({ message: "Tempo traveller deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete tempo traveller", error: error.message });
  }
};

// --- GROUPED (for sitemap) ---
export const getGroupedTempoTravellers = async (req, res, next) => {
  try {
    const grouped = await TempoTraveller.find({}, { city: 1, slug: 1 }).sort({ city: 1 });
    res.status(200).json(grouped);
  } catch (error) {
    next(error);
  }
};
