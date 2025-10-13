import VendorPartner from "../models/VendorPartner.js";
import slugify from "slugify";
import xlsx from "xlsx";

// Helper to create slug
const generateVendorPartnerSlug = (city) => {
  return slugify(city, { lower: true, strict: true });
};


// --- BULK UPLOAD VIA EXCEL ---
export const uploadVendorPartnersFromSheet = async (req, res) => {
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
          slug: generateVendorPartnerSlug(cityName),
          title: row.title || `Partner with us in ${cityName}`,
          description: row.description || "",
          metaTitle: row.metaTitle || `Vendor Partner in ${cityName}`,
          metaDescription: row.metaDescription || `Join as a vendor partner in ${cityName}`,
          services: [],
          faqs: [],
          sections: [],
        };
      })
      .filter(Boolean);

    await VendorPartner.deleteMany({});
    await VendorPartner.insertMany(partnersToSeed);

    res.status(201).json({
      message: `${partnersToSeed.length} vendor partner entries imported successfully.`,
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
export const getAllVendorPartners = async (req, res) => {
  try {
    const partners = await VendorPartner.find().sort({ city: 1 });
    res.status(200).json(partners);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch vendor partners", error: error.message });
  }
};

// --- GET BY SLUG ---
export const getVendorPartnerBySlug = async (req, res) => {
  try {
    const partner = await VendorPartner.findOne({ slug: req.params.slug });
    if (!partner) return res.status(404).json({ message: "Vendor partner not found" });
    res.status(200).json(partner);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch vendor partner", error: error.message });
  }
};


// --- CREATE ---
export const createVendorPartner = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, services, faqs, sections } = req.body;

    if (!city) return res.status(400).json({ message: "City name is required" });

    const slug = generateVendorPartnerSlug(city);
    const existing = await VendorPartner.findOne({ slug });
    if (existing) {
      return res.status(409).json({ message: "This vendor-partner city already exists" });
    }

    const newPartner = await VendorPartner.create({
      city,
      slug,
      title,
      description,
      metaTitle,
      metaDescription,
      services: services ? JSON.parse(services) : [],
      faqs: faqs ? JSON.parse(faqs) : [],
      sections: sections ? JSON.parse(sections) : [],
    });

    res.status(201).json(newPartner);
  } catch (error) {
    res.status(500).json({ message: "Failed to create vendor partner", error: error.message });
  }
};

// --- UPDATE ---
export const updateVendorPartner = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, services, faqs, sections } = req.body;

    const updateData = {
      title,
      description,
      metaTitle,
      metaDescription,
      services: services ? JSON.parse(services) : undefined,
      faqs: faqs ? JSON.parse(faqs) : undefined,
      sections: sections ? JSON.parse(sections) : undefined,
    };

    if (city) {
      updateData.city = city;
      updateData.slug = generateVendorPartnerSlug(city);
    }

    Object.keys(updateData).forEach((key) => updateData[key] === undefined && delete updateData[key]);

    const updated = await VendorPartner.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "Vendor partner not found" });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update vendor partner", error: error.message });
  }
};

// --- DELETE ---
export const deleteVendorPartner = async (req, res) => {
  try {
    const deleted = await VendorPartner.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Vendor partner not found" });
    res.status(200).json({ message: "Vendor partner deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete vendor partner", error: error.message });
  }
};

// --- GROUPED (for sitemap) ---
export const getGroupedVendorPartners = async (req, res, next) => {
  try {
    const grouped = await VendorPartner.find({}, { city: 1, slug: 1 }).sort({ city: 1 });
    res.status(200).json(grouped);
  } catch (error) {
    next(error);
  }
};
