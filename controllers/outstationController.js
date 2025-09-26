// import Outstation from "../models/outstationModel.js";
// import path from "path";
// import fs from "fs";

// /**
//  * Utility: Parse JSON string if necessary
//  */
// const parseIfString = (value, fallback = []) => {
//   if (!value) return fallback;
//   if (typeof value === "string") {
//     try {
//       return JSON.parse(value);
//     } catch (err) {
//       console.error("❌ JSON parse error:", err);
//       return fallback;
//     }
//   }
//   return value;
// };

// // Ensure uploads/sections folder exists
// const ensureSectionsFolder = () => {
//   const sectionsUploadDir = path.join(process.cwd(), "uploads", "sections");
//   if (!fs.existsSync(sectionsUploadDir)) {
//     fs.mkdirSync(sectionsUploadDir, { recursive: true });
//     console.log("✅ Created uploads/sections folder");
//   }
// };

// /**
//  * ✅ Get All Outstations
//  */
// export const getOutstations = async (req, res) => {
//   try {
//     const cities = await Outstation.find().sort({ createdAt: -1 });
//     res.status(200).json(cities);
//   } catch (error) {
//     console.error("❌ Get Outstations Error:", error);
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * ✅ Get Single Outstation by Slug
//  */
// export const getOutstationBySlug = async (req, res) => {
//   try {
//     const city = await Outstation.findOne({ slug: req.params.slug });
//     if (!city) return res.status(404).json({ message: "City not found" });
//     res.status(200).json(city);
//   } catch (error) {
//     console.error("❌ Get Outstation Error:", error);
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * ✅ Add New Outstation
//  */
// export const addOutstation = async (req, res) => {
//   try {
//     ensureSectionsFolder(); // Ensure folder exists

//     const body = req.body;
//     const data = {
//       name: body.name,
//       slug: body.slug,
//       descriptions: parseIfString(body.descriptions),
//       sections: parseIfString(body.sections),
//       faqs: parseIfString(body.faqs),
//       fares: parseIfString(body.fares),
//       whyBook: parseIfString(body.whyBook),
//       extraInfo: body.extraInfo || "",
//     };

//     // Map newly uploaded section images
//     if (req.files?.length) {
//       req.files.forEach((file, index) => {
//         if (data.sections[index]) {
//           data.sections[index].image = `/uploads/sections/${file.filename}`;
//         }
//       });
//     }

//     const city = new Outstation(data);
//     await city.save();
//     res.status(201).json(city);
//   } catch (error) {
//     console.error("❌ Add Outstation Error:", error);
//     res.status(400).json({ message: error.message });
//   }
// };

// /**
//  * ✅ Update Outstation
//  */
// export const updateOutstation = async (req, res) => {
//   try {
//     ensureSectionsFolder(); // Ensure folder exists

//     const body = req.body;
//     const data = {
//       name: body.name,
//       slug: body.slug,
//       descriptions: JSON.parse(body.descriptions || '[]'),
//       sections: JSON.parse(body.sections || '[]'),
//       faqs: JSON.parse(body.faqs || '[]'),
//       fares: JSON.parse(body.fares || '[]'),
//       whyBook: JSON.parse(body.whyBook || '[]'),
//       extraInfo: body.extraInfo || "",
//     };

//     // Only update section images if new files are uploaded
//     if (req.files?.length) {
//       req.files.forEach((file, index) => {
//         if (data.sections[index]) {
//           data.sections[index].image = `/uploads/sections/${file.filename}`;
//         }
//       });
//     }

//     const city = await Outstation.findOneAndUpdate(
//       { slug: req.params.slug },
//       { $set: data },
//       { new: true }
//     );

//     if (!city) return res.status(404).json({ message: "City not found" });
//     res.status(200).json(city);
//   } catch (error) {
//     console.error("❌ Update Outstation Error:", error);
//     res.status(400).json({ message: error.message });
//   }
// };

// /**
//  * ✅ Delete Outstation
//  */
// export const deleteOutstation = async (req, res) => {
//   try {
//     const city = await Outstation.findOneAndDelete({ slug: req.params.slug });
//     if (!city) return res.status(404).json({ message: "City not found" });

//     // Delete section images from disk
//     city.sections.forEach((section) => {
//       if (section.image) {
//         const filePath = path.join(process.cwd(), section.image.replace("/", path.sep));
//         if (fs.existsSync(filePath)) {
//           fs.unlinkSync(filePath);
//         }
//       }
//     });

//     res.status(200).json({ message: "City deleted successfully" });
//   } catch (error) {
//     console.error("❌ Delete Outstation Error:", error);
//     res.status(500).json({ message: error.message });
//   }
// };






import Outstation from "../models/outstationModel.js";
import cloudinary from "../config/cloudinary.js";

// --- GET ---
export const getOutstations = async (req, res) => {
  try {
    const outstations = await Outstation.find().sort({ createdAt: -1 });
    res.status(200).json(outstations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOutstationBySlug = async (req, res) => {
  try {
    const outstation = await Outstation.findOne({ slug: req.params.slug });
    if (!outstation) return res.status(404).json({ message: "Not found" });
    res.status(200).json(outstation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- ADD ---
export const addOutstation = async (req, res) => {
  try {
    const sections = req.body.sections ? JSON.parse(req.body.sections) : [];

    // Upload section images to Cloudinary
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const result = await cloudinary.uploader.upload(file.path, { folder: "outstation_sections" });
        sections[i].image = result.secure_url;
      }
    }

    const outstation = new Outstation({
      ...req.body,
      descriptions: JSON.parse(req.body.descriptions || "[]"),
      fares: JSON.parse(req.body.fares || "[]"),
      whyBook: JSON.parse(req.body.whyBook || "[]"),
      faqs: JSON.parse(req.body.faqs || "[]"),
      sections,
    });

    await outstation.save();
    res.status(201).json(outstation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- UPDATE ---
// export const updateOutstation = async (req, res) => {
//   try {
//     const outstation = await Outstation.findOne({ slug: req.params.slug });
//     if (!outstation) return res.status(404).json({ message: "Not found" });

//     const sections = req.body.sections ? JSON.parse(req.body.sections) : [];

//     // Upload section images if provided
//     if (req.files && req.files.length > 0) {
//       for (let i = 0; i < req.files.length; i++) {
//         const file = req.files[i];
//         const result = await cloudinary.uploader.upload(file.path, { folder: "outstation_sections" });
//         sections[i].image = result.secure_url;
//       }
//     }

//     // Update fields
//     outstation.name = req.body.name || outstation.name;
//     outstation.descriptions = JSON.parse(req.body.descriptions || "[]");
//     outstation.fares = JSON.parse(req.body.fares || "[]");
//     outstation.whyBook = JSON.parse(req.body.whyBook || "[]");
//     outstation.faqs = JSON.parse(req.body.faqs || "[]");
//     outstation.sections = sections;
//     outstation.extraInfo = req.body.extraInfo || outstation.extraInfo;
//     outstation.atAGlance = req.body.atAGlance || outstation.atAGlance;

//     await outstation.save();
//     res.status(200).json(outstation);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "outstation_sections" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

export const updateOutstation = async (req, res) => {
  try {
    const outstation = await Outstation.findOne({ slug: req.params.slug });
    if (!outstation) return res.status(404).json({ message: "Not found" });

    // Parse fields safely
    const sections = typeof req.body.sections === 'string' ? JSON.parse(req.body.sections) : req.body.sections || [];
    const descriptions = typeof req.body.descriptions === 'string' ? JSON.parse(req.body.descriptions) : req.body.descriptions || [];
    const fares = typeof req.body.fares === 'string' ? JSON.parse(req.body.fares) : req.body.fares || [];
    const whyBook = typeof req.body.whyBook === 'string' ? JSON.parse(req.body.whyBook) : req.body.whyBook || [];
    const faqs = typeof req.body.faqs === 'string' ? JSON.parse(req.body.faqs) : req.body.faqs || [];

    // Upload new section images if provided
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        if (!sections[i]) continue; // skip if section not found
        const file = req.files[i];
        const url = await uploadToCloudinary(file.buffer);
        sections[i].image = url;
      }
    }

    // Update fields
    outstation.name = req.body.name || outstation.name;
    outstation.descriptions = descriptions;
    outstation.fares = fares;
    outstation.whyBook = whyBook;
    outstation.faqs = faqs;
    outstation.sections = sections;
    outstation.extraInfo = req.body.extraInfo || outstation.extraInfo;
    outstation.atAGlance = req.body.atAGlance || outstation.atAGlance;

    await outstation.save();
    res.status(200).json(outstation);
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// --- DELETE ---
export const deleteOutstation = async (req, res) => {
  try {
    const deleted = await Outstation.findOneAndDelete({ slug: req.params.slug });
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
