import CarAttachment from "../models/CarAttachment.js";
import slugify from "slugify";
import xlsx from "xlsx";

// Helper function to generate a car-attachment slug
const generateCarAttachmentSlug = (city) => {
  return slugify(city, { lower: true, strict: true });
};


// --- UPLOAD VIA EXCEL ---
export const uploadCarAttachmentsFromSheet = async (req, res) => {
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

    const attachmentsToSeed = jsonData
      .map((row) => {
        if (!row.city) return null;
        const cityName = String(row.city).trim();

        return {
          city: cityName,
          slug: generateCarAttachmentSlug(cityName),
          title: row.title || `Attach your car with us in ${cityName}`,
          description: row.description || "",
          metaTitle: row.metaTitle || `Car Attachment in ${cityName}`,
          metaDescription: row.metaDescription || `Join our car attachment program in ${cityName}`,
          fleets: [],
          faqs: [],
          sections: [],
        };
      })
      .filter(Boolean);

    await CarAttachment.deleteMany({});
    await CarAttachment.insertMany(attachmentsToSeed);

    res.status(201).json({
      message: `${attachmentsToSeed.length} car attachment entries imported successfully.`,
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
export const getAllCarAttachments = async (req, res) => {
  try {
    const attachments = await CarAttachment.find().sort({ city: 1 });
    res.status(200).json(attachments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch car attachments", error: error.message });
  }
};

// --- GET BY SLUG ---
export const getCarAttachmentBySlug = async (req, res) => {
  try {
    const attachment = await CarAttachment.findOne({ slug: req.params.slug });
    if (!attachment) return res.status(404).json({ message: "Car attachment not found" });
    res.status(200).json(attachment);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch car attachment", error: error.message });
  }
};


// --- CREATE MANUALLY ---
export const createCarAttachment = async (req, res) => {
  try {
    const { city, title, description, metaTitle, metaDescription, fleets, faqs, sections } = req.body;

    if (!city) return res.status(400).json({ message: "City name is required" });

    const slug = generateCarAttachmentSlug(city);
    const existing = await CarAttachment.findOne({ slug });
    if (existing) {
      return res.status(409).json({ message: "This car-attachment city already exists" });
    }

    const newAttachment = await CarAttachment.create({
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

    res.status(201).json(newAttachment);
  } catch (error) {
    res.status(500).json({ message: "Failed to create car attachment", error: error.message });
  }
};

// --- UPDATE ---
export const updateCarAttachment = async (req, res) => {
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
      updateData.slug = generateCarAttachmentSlug(city);
    }

    Object.keys(updateData).forEach((key) => updateData[key] === undefined && delete updateData[key]);

    const updated = await CarAttachment.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "Car attachment not found" });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update car attachment", error: error.message });
  }
};

// --- DELETE ---
export const deleteCarAttachment = async (req, res) => {
  try {
    const deleted = await CarAttachment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Car attachment not found" });
    res.status(200).json({ message: "Car attachment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete car attachment", error: error.message });
  }
};

// --- GROUPED (for sitemap) ---
export const getGroupedCarAttachments = async (req, res, next) => {
  try {
    const grouped = await CarAttachment.find({}, { city: 1, slug: 1 }).sort({ city: 1 });
    res.status(200).json(grouped);
  } catch (error) {
    next(error);
  }
};
