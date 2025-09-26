// import Airport from "../models/airport.model.js";

// /**
//  * @desc Get all airports
//  * @route GET /api/airports
//  * @access Public
//  */
// export const getAirports = async (req, res, next) => {
//   try {
//     const airports = await Airport.find().sort({ name: 1 }); // Alphabetical order
//     res.status(200).json({ success: true, airports });
//   } catch (error) {
//     next(error);
//   }
// };

// /**
//  * @desc Get single airport by slug
//  * @route GET /api/airports/:slug
//  * @access Public
//  */
// export const getAirportBySlug = async (req, res, next) => {
//   try {
//     const airport = await Airport.findOne({ slug: req.params.slug });

//     if (!airport) {
//       return res.status(404).json({ success: false, message: "Airport not found" });
//     }

//     res.status(200).json({ success: true, airport });
//   } catch (error) {
//     next(error);
//   }
// };



// controllers/airportController.js


// import Airport from "../models/airport.model.js";

// // ✅ Get all airports
// export const getAirports = async (req, res) => {
//   try {
//     const airports = await Airport.find({}, "name slug code"); // sirf basic info bheje list ke liye
//     res.status(200).json(airports);
//   } catch (error) {
//     console.error("Error fetching airports:", error);
//     res.status(500).json({ message: "Failed to fetch airports" });
//   }
// };

// // ✅ Get airport by slug (for detail page)
// export const getAirportBySlug = async (req, res) => {
//   try {
//     const { slug } = req.params;
//     const airport = await Airport.findOne({ slug });

//     if (!airport) {
//       return res.status(404).json({ message: "Airport not found" });
//     }

//     // Agar kuch fields missing hain, unko default value de do
//     const safeAirport = {
//       _id: airport._id,
//       name: airport.name,
//       code: airport.code,
//       slug: airport.slug,
//       description:
//         airport.description ||
//         "Detailed description not available for this airport.",
//       transfers: airport.transfers || [],
//       whyBook:
//         airport.whyBook?.length > 0
//           ? airport.whyBook
//           : [
//               "Excellent reputation",
//               "No credit card fees",
//               "Tolls included",
//               "Free cancellation",
//               "Professional drivers",
//               "Hassle-free booking",
//             ],
//       extraInfo:
//         airport.extraInfo ||
//         "Our drivers track your flight and will wait at the airport. Please share your flight details with us.",
//     };

//     res.status(200).json(safeAirport);
//   } catch (error) {
//     console.error("Error fetching airport details:", error);
//     res.status(500).json({ message: "Failed to fetch airport details" });
//   }
// };



import Airport from "../models/airport.model.js";
import cloudinary from "../config/cloudinary.js"; // make sure you have cloudinary config
import fs from "fs";

// ✅ Get all airports (list view)
export const getAirports = async (req, res) => {
  try {
    const airports = await Airport.find({}, "name slug code");
    res.status(200).json(airports);
  } catch (error) {
    console.error("Error fetching airports:", error);
    res.status(500).json({ message: "Failed to fetch airports" });
  }
};

// ✅ Get airport by slug (detail page)
export const getAirportBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const airport = await Airport.findOne({ slug });

    if (!airport) {
      return res.status(404).json({ message: "Airport not found" });
    }

    const safeAirport = {
      _id: airport._id,
      name: airport.name,
      code: airport.code,
      slug: airport.slug,
      description: airport.description || "Detailed description not available for this airport.",
      transfers: airport.transfers || [],
      sections: airport.sections || [],
      faqs: airport.faqs || [],
      whyBook: airport.whyBook?.length > 0 ? airport.whyBook : [
        "Excellent reputation",
        "No credit card fees",
        "Tolls included",
        "Free cancellation",
        "Professional drivers",
        "Hassle-free booking",
      ],
      extraInfo: airport.extraInfo || "Our drivers track your flight and will wait at the airport. Please share your flight details with us.",
    };

    res.status(200).json(safeAirport);
  } catch (error) {
    console.error("Error fetching airport details:", error);
    res.status(500).json({ message: "Failed to fetch airport details" });
  }
};

// ✅ Create airport with section images
export const createAirport = async (req, res) => {
  try {
    const { sections, ...rest } = req.body;
    const parsedSections = sections ? JSON.parse(sections) : [];

    // Handle section images
    for (let i = 0; i < parsedSections.length; i++) {
      if (req.files && req.files[`sectionImage_${i}`]) {
        const file = req.files[`sectionImage_${i}`][0];
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "airports/sections",
        });
        parsedSections[i].image = result.secure_url;
        fs.unlinkSync(file.path); // remove temp file
      }
    }

    const airport = new Airport({
      ...rest,
      sections: parsedSections,
    });

    await airport.save();
    res.status(201).json(airport);
  } catch (error) {
    console.error("Error creating airport:", error);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Update airport by ID with section images
export const updateAirport = async (req, res) => {
  try {
    const { id } = req.params;
    const { sections, ...rest } = req.body;
    let parsedSections = sections ? JSON.parse(sections) : [];

    // Handle section images
    for (let i = 0; i < parsedSections.length; i++) {
      if (req.files && req.files[`sectionImage_${i}`]) {
        const file = req.files[`sectionImage_${i}`][0];
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "airports/sections",
        });
        parsedSections[i].image = result.secure_url;
        fs.unlinkSync(file.path); // remove temp file
      }
    }

    const updated = await Airport.findByIdAndUpdate(
      id,
      { ...rest, sections: parsedSections },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Airport not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    console.error("Error updating airport:", error);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete airport by ID
export const deleteAirport = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Airport.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Airport not found" });
    }

    res.status(200).json({ message: "Airport deleted successfully" });
  } catch (error) {
    console.error("Error deleting airport:", error);
    res.status(500).json({ message: "Failed to delete airport" });
  }
};
