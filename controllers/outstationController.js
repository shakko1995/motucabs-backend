// // SiteMap Outstation Controller


// import Outstation from "../models/outstationModel.js";

// // ✅ Get all outstations
// export const getOutstations = async (req, res) => {
//   try {
//     const cities = await Outstation.find();
//     res.json(cities);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ✅ Get outstation by slug
// export const getOutstationBySlug = async (req, res) => {
//   try {
//     const city = await Outstation.findOne({ slug: req.params.slug });
//     if (!city) return res.status(404).json({ message: "City not found" });
//     res.json(city);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ✅ Add new outstation
// export const addOutstation = async (req, res) => {
//   try {
//     const city = new Outstation(req.body);
//     await city.save();
//     res.status(201).json(city);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // ✅ Update outstation
// export const updateOutstation = async (req, res) => {
//   try {
//     const city = await Outstation.findOneAndUpdate(
//       { slug: req.params.slug },
//       req.body,
//       { new: true }
//     );
//     if (!city) return res.status(404).json({ message: "City not found" });
//     res.json(city);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // ✅ Delete outstation
// export const deleteOutstation = async (req, res) => {
//   try {
//     const city = await Outstation.findOneAndDelete({ slug: req.params.slug });
//     if (!city) return res.status(404).json({ message: "City not found" });
//     res.json({ message: "City deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


import Outstation from "../models/outstationModel.js";

// ✅ Get all outstations
export const getOutstations = async (req, res) => {
    try {
        const cities = await Outstation.find().sort({ createdAt: -1 });
        res.status(200).json(cities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ Get outstation by slug
export const getOutstationBySlug = async (req, res) => {
    try {
        const city = await Outstation.findOne({ slug: req.params.slug });
        if (!city) return res.status(404).json({ message: "City not found" });
        res.status(200).json(city);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ Add new outstation
// export const addOutstation = async (req, res) => {
//   try {
//     const data = {
//       ...req.body,
//       descriptions: req.body.descriptions || [],
//       sections: req.body.sections || [],
//       faqs: req.body.faqs || [],
//       fares: req.body.fares || [],
//     };

//     const city = new Outstation(data);
//     await city.save();
//     res.status(201).json(city);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

export const addOutstation = async (req, res) => {
    try {
        const body = req.body;

        const data = {
            name: body.name,
            slug: body.slug,
            descriptions: body.descriptions ? JSON.parse(body.descriptions) : [],
            sections: body.sections ? JSON.parse(body.sections) : [],
            faqs: body.faqs ? JSON.parse(body.faqs) : [],
            fares: body.fares ? JSON.parse(body.fares) : [],
            whyBook: body.whyBook ? JSON.parse(body.whyBook) : [],
        };

        // Agar file aayi hai to usko sections me map karo
        if (req.files?.length) {
            req.files.forEach((file, index) => {
                if (data.sections[index]) {
                    data.sections[index].image = `/uploads/sections/${file.filename}`;
                }
            });
        }

        const city = new Outstation(data);
        await city.save();
        res.status(201).json(city);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// ✅ Update outstation
export const updateOutstation = async (req, res) => {
    try {
        const data = {
            ...req.body,
            descriptions: req.body.descriptions || [],
            sections: req.body.sections || [],
            faqs: req.body.faqs || [],
            fares: req.body.fares || [],
        };

        const city = await Outstation.findOneAndUpdate(
            { slug: req.params.slug },
            data,
            { new: true }
        );

        if (!city) return res.status(404).json({ message: "City not found" });
        res.status(200).json(city);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// ✅ Delete outstation
export const deleteOutstation = async (req, res) => {
    try {
        const city = await Outstation.findOneAndDelete({ slug: req.params.slug });
        if (!city) return res.status(404).json({ message: "City not found" });
        res.status(200).json({ message: "City deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

