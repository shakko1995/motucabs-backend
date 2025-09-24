// import AdminPage from "../models/adminPage.model.js";

// // ✅ Create Page
// export const createAdminPage = async (req, res) => {
//     try {
//         let payload = { ...req.body };

//         // ✅ Parse JSON fields if they are strings
//         if (payload.sections && typeof payload.sections === "string") payload.sections = JSON.parse(payload.sections);
//         if (payload.faqs && typeof payload.faqs === "string") payload.faqs = JSON.parse(payload.faqs);
//         if (payload.metaKeywords && typeof payload.metaKeywords === "string") payload.metaKeywords = JSON.parse(payload.metaKeywords);

//         // Banner Image
//         if (req.files && req.files.bannerImage && req.files.bannerImage[0]) {
//             payload.bannerImage = req.files.bannerImage[0].path;
//         }

//         // Banner Title & Alt Text (from req.body)
//         if (req.body.bannerTitle) payload.bannerTitle = req.body.bannerTitle;
//         if (req.body.bannerAltText) payload.bannerAltText = req.body.bannerAltText;

//         // Sections Images
//         if (req.files && req.files.sectionImages) {
//             payload.sections = payload.sections || [];
//             req.files.sectionImages.forEach((file, index) => {
//                 if (!payload.sections[index]) payload.sections[index] = {};
//                 payload.sections[index].image = file.path;
//             });
//         }

//         const page = await AdminPage.create(payload);
//         res.status(201).json({ success: true, page });
//     } catch (err) {
//         // Duplicate slug error handling
//         if (err.code === 11000 && err.keyPattern && err.keyPattern.slug) {
//             return res.status(400).json({
//                 success: false,
//                 message: `Slug "${req.body.slug}" already exists. Use a unique slug.`,
//             });
//         }
//         res.status(400).json({ success: false, message: err.message });
//     }
// };


// // ✅ Get All Pages (Admin View)
// export const getAllPages = async (req, res) => {
//     try {
//         const pages = await AdminPage.find();
//         res.status(200).json({ success: true, pages });
//     } catch (err) {
//         res.status(500).json({ success: false, message: err.message });
//     }
// };

// // ✅ Get Single Page by Slug (Frontend)
// export const getPageBySlug = async (req, res) => {
//     try {
//         const normalizedSlug = req.params.slug.replace(/\//g, "_");
//         const page = await AdminPage.findOne({ slug: normalizedSlug, isPublished: true });
//         if (!page) return res.status(404).json({ success: false, message: "Page not found" });
//         res.status(200).json({ success: true, page });
//     } catch (err) {
//         res.status(500).json({ success: false, message: err.message });
//     }
// };

// // ✅ Update Page (Admin)
// export const updateAdminPage = async (req, res) => {
//     try {
//         let payload = { ...req.body };

//         // Parse JSON fields
//         if (payload.sections && typeof payload.sections === "string") payload.sections = JSON.parse(payload.sections);
//         if (payload.faqs && typeof payload.faqs === "string") payload.faqs = JSON.parse(payload.faqs);
//         if (payload.metaKeywords && typeof payload.metaKeywords === "string") payload.metaKeywords = JSON.parse(payload.metaKeywords);

//         // Banner Image
//         if (req.files && req.files.bannerImage && req.files.bannerImage[0]) {
//             payload.bannerImage = req.files.bannerImage[0].path;
//         }

//         // Banner Title & Alt Text
//         if (req.body.bannerTitle) payload.bannerTitle = req.body.bannerTitle;
//         if (req.body.bannerAltText) payload.bannerAltText = req.body.bannerAltText;

//         // Sections Images
//         if (req.files && req.files.sectionImages) {
//             payload.sections = payload.sections || [];
//             req.files.sectionImages.forEach((file, index) => {
//                 if (!payload.sections[index]) payload.sections[index] = {};
//                 payload.sections[index].image = file.path;
//             });
//         }

//         const page = await AdminPage.findByIdAndUpdate(req.params.id, payload, { new: true });
//         if (!page) return res.status(404).json({ success: false, message: "Page not found" });

//         res.status(200).json({ success: true, page });
//     } catch (err) {
//         // Duplicate slug error
//         if (err.code === 11000 && err.keyPattern && err.keyPattern.slug) {
//             return res.status(400).json({
//                 success: false,
//                 message: `Slug "${req.body.slug}" already exists. Use a unique slug.`,
//             });
//         }
//         res.status(400).json({ success: false, message: err.message });
//     }
// };


// // ✅ Delete Page (Admin)
// export const deleteAdminPage = async (req, res) => {
//     try {
//         const deleted = await AdminPage.findByIdAndDelete(req.params.id);
//         if (!deleted) return res.status(404).json({ success: false, message: "Page not found" });
//         res.status(200).json({ success: true, message: "Page deleted successfully" });
//     } catch (err) {
//         res.status(500).json({ success: false, message: err.message });
//     }
// };






// controllers/adminPage.controller.js
import AdminPage from "../models/adminPage.model.js";

/**
 * ✅ Create Admin Page
 */
export const createAdminPage = async (req, res) => {
  try {
    let payload = { ...req.body };

    // ✅ Parse JSON fields safely
    if (payload.sections && typeof payload.sections === "string") {
      payload.sections = JSON.parse(payload.sections);
    }
    if (payload.faqs && typeof payload.faqs === "string") {
      payload.faqs = JSON.parse(payload.faqs);
    }
    if (payload.metaKeywords && typeof payload.metaKeywords === "string") {
      payload.metaKeywords = JSON.parse(payload.metaKeywords);
    }

    // ✅ Banner Image Upload
    if (req.files && req.files.bannerImage && req.files.bannerImage[0]) {
      payload.bannerImage = req.files.bannerImage[0].path;
    }

    // ✅ Banner Fields
    if (req.body.bannerTitle) payload.bannerTitle = req.body.bannerTitle;
    if (req.body.bannerAltText) payload.bannerAltText = req.body.bannerAltText;
    if (req.body.bannerAlign) payload.bannerAlign = req.body.bannerAlign; // 👈 NEW

    // ✅ Section Images Upload
    if (req.files && req.files.sectionImages) {
      payload.sections = payload.sections || [];
      req.files.sectionImages.forEach((file, index) => {
        if (!payload.sections[index]) payload.sections[index] = {};
        payload.sections[index].image = file.path;
      });
    }

    const page = await AdminPage.create(payload);
    return res.status(201).json({ success: true, page });
  } catch (err) {
    if (err.code === 11000 && err.keyPattern && err.keyPattern.slug) {
      return res.status(400).json({
        success: false,
        message: `Slug "${req.body.slug}" already exists. Use a unique slug.`,
      });
    }
    return res.status(400).json({ success: false, message: err.message });
  }
};

/**
 * ✅ Get All Pages (Admin View)
 */
export const getAllPages = async (req, res) => {
  try {
    const pages = await AdminPage.find();
    return res.status(200).json({ success: true, pages });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * ✅ Get Single Page by Slug (Frontend)
 */
export const getPageBySlug = async (req, res) => {
  try {
    const normalizedSlug = req.params.slug.replace(/\//g, "_");
    const page = await AdminPage.findOne({
      slug: normalizedSlug,
      isPublished: true,
    });

    if (!page) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    return res.status(200).json({ success: true, page });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * ✅ Update Admin Page
 */
export const updateAdminPage = async (req, res) => {
  try {
    let payload = { ...req.body };

    // ✅ Parse JSON fields safely
    if (payload.sections && typeof payload.sections === "string") {
      payload.sections = JSON.parse(payload.sections);
    }
    if (payload.faqs && typeof payload.faqs === "string") {
      payload.faqs = JSON.parse(payload.faqs);
    }
    if (payload.metaKeywords && typeof payload.metaKeywords === "string") {
      payload.metaKeywords = JSON.parse(payload.metaKeywords);
    }

    // ✅ Banner Image Upload
    if (req.files && req.files.bannerImage && req.files.bannerImage[0]) {
      payload.bannerImage = req.files.bannerImage[0].path;
    }

    // ✅ Banner Fields
    if (req.body.bannerTitle) payload.bannerTitle = req.body.bannerTitle;
    if (req.body.bannerAltText) payload.bannerAltText = req.body.bannerAltText;
    if (req.body.bannerAlign) payload.bannerAlign = req.body.bannerAlign; // 👈 NEW

    // ✅ Section Images Upload
    if (req.files && req.files.sectionImages) {
      payload.sections = payload.sections || [];
      req.files.sectionImages.forEach((file, index) => {
        if (!payload.sections[index]) payload.sections[index] = {};
        payload.sections[index].image = file.path;
      });
    }

    const page = await AdminPage.findByIdAndUpdate(req.params.id, payload, {
      new: true,
    });

    if (!page) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    return res.status(200).json({ success: true, page });
  } catch (err) {
    if (err.code === 11000 && err.keyPattern && err.keyPattern.slug) {
      return res.status(400).json({
        success: false,
        message: `Slug "${req.body.slug}" already exists. Use a unique slug.`,
      });
    }
    return res.status(400).json({ success: false, message: err.message });
  }
};

/**
 * ✅ Delete Page
 */
export const deleteAdminPage = async (req, res) => {
  try {
    const deleted = await AdminPage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }
    return res
      .status(200)
      .json({ success: true, message: "Page deleted successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

