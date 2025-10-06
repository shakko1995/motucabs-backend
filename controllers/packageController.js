// import Package from "../models/Package.js";
// import slugify from "slugify";

// /* ---------------------------------------
// ✅ CREATE NEW PACKAGE (Admin)
// ----------------------------------------*/
// export const createPackage = async (req, res) => {
//   try {
//     const { title } = req.body;
//     const slug = slugify(title, { lower: true });

//     const newPackage = new Package({ ...req.body, slug });
//     await newPackage.save();

//     res.status(201).json({ success: true, message: "Package created", data: newPackage });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* ---------------------------------------
// ✅ UPDATE PACKAGE (Admin)
// ----------------------------------------*/
// export const updatePackage = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updated = await Package.findByIdAndUpdate(id, req.body, { new: true });
//     if (!updated) return res.status(404).json({ success: false, message: "Package not found" });
//     res.json({ success: true, message: "Package updated", data: updated });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* ---------------------------------------
// ✅ DELETE PACKAGE (Admin)
// ----------------------------------------*/
// export const deletePackage = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deleted = await Package.findByIdAndDelete(id);
//     if (!deleted) return res.status(404).json({ success: false, message: "Package not found" });
//     res.json({ success: true, message: "Package deleted" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* ---------------------------------------
// ✅ GET ALL PACKAGES (Public)
// ----------------------------------------*/
// export const getAllPackages = async (req, res) => {
//   try {
//     const { fromState, minNights, maxNights } = req.query;

//     const filter = {};
//     if (fromState) filter.fromState = { $regex: fromState, $options: "i" };
//     if (minNights && maxNights)
//       filter.nights = { $gte: Number(minNights), $lte: Number(maxNights) };

//     const packages = await Package.find(filter).sort({ createdAt: -1 });
//     res.json({ success: true, count: packages.length, data: packages });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* ---------------------------------------
// ✅ GET SINGLE PACKAGE BY SLUG (Public)
// ----------------------------------------*/
// export const getSinglePackage = async (req, res) => {
//   try {
//     const { slug } = req.params;
//     const pkg = await Package.findOne({ slug });
//     if (!pkg) return res.status(404).json({ success: false, message: "Package not found" });
//     res.json({ success: true, data: pkg });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };




import Package from "../models/Package.js";
import slugify from "slugify";

/* ---------------------------------------
✅ CREATE NEW PACKAGE (Admin)
----------------------------------------*/
export const createPackage = async (req, res) => {
  try {
    const { title } = req.body;
    const slug = slugify(title, { lower: true, strict: true });

    // Check if slug already exists
    const existingPackage = await Package.findOne({ slug });
    if (existingPackage) {
      return res.status(400).json({ 
        success: false, 
        message: "A package with this title already exists" 
      });
    }

    const newPackage = new Package({ ...req.body, slug });
    await newPackage.save();

    res.status(201).json({ 
      success: true, 
      message: "Package created successfully", 
      data: newPackage 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ UPDATE PACKAGE (Admin)
----------------------------------------*/
export const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    // If title is being updated, regenerate slug
    if (title) {
      const slug = slugify(title, { lower: true, strict: true });
      req.body.slug = slug;
    }

    const updated = await Package.findByIdAndUpdate(
      id, 
      req.body, 
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ 
        success: false, 
        message: "Package not found" 
      });
    }

    res.json({ 
      success: true, 
      message: "Package updated successfully", 
      data: updated 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ DELETE PACKAGE (Admin)
----------------------------------------*/
export const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Package.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ 
        success: false, 
        message: "Package not found" 
      });
    }

    res.json({ 
      success: true, 
      message: "Package deleted successfully" 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ GET ALL PACKAGES (Public)
With Filtering Support
----------------------------------------*/
export const getAllPackages = async (req, res) => {
  try {
    const { 
      fromState, 
      fromCity, 
      minNights, 
      maxNights, 
      category,
      isFeatured,
      isActive   // Default to active packages only
    } = req.query;

    const filter = {};

    // Filter by state
    if (fromState) {
      filter.fromState = { $regex: fromState, $options: "i" };
    }

    // Filter by city
    if (fromCity) {
      filter.fromCity = { $regex: fromCity, $options: "i" };
    }

    // Filter by nights range
    if (minNights || maxNights) {
      filter.nights = {};
      if (minNights) filter.nights.$gte = Number(minNights);
      if (maxNights) filter.nights.$lte = Number(maxNights);
    }

    // Filter by category
    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    // Filter by featured status
    if (isFeatured !== undefined) {
      filter.isFeatured = isFeatured === 'true';
    }

    // Filter by active status
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }

    const packages = await Package.find(filter)
      .sort({ createdAt: -1 })
      .select('-__v');

    res.json({ 
      success: true, 
      count: packages.length, 
      data: packages 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ GET SINGLE PACKAGE BY SLUG (Public)
----------------------------------------*/
export const getSinglePackage = async (req, res) => {
  try {
    const { slug } = req.params;
    
    const pkg = await Package.findOne({ slug, isActive: true })
      .select('-__v');

    if (!pkg) {
      return res.status(404).json({ 
        success: false, 
        message: "Package not found or inactive" 
      });
    }

    res.json({ 
      success: true, 
      data: pkg 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ GET SINGLE PACKAGE BY ID (Admin)
----------------------------------------*/
export const getPackageById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const pkg = await Package.findById(id).select('-__v');

    if (!pkg) {
      return res.status(404).json({ 
        success: false, 
        message: "Package not found" 
      });
    }

    res.json({ 
      success: true, 
      data: pkg 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ GET FEATURED PACKAGES (Public)
----------------------------------------*/
export const getFeaturedPackages = async (req, res) => {
  try {
    const packages = await Package.find({ 
      isFeatured: true, 
      isActive: true 
    })
      .sort({ createdAt: -1 })
      .limit(6)
      .select('-__v');

    res.json({ 
      success: true, 
      count: packages.length, 
      data: packages 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

/* ---------------------------------------
✅ SEARCH PACKAGES (Public)
----------------------------------------*/
export const searchPackages = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ 
        success: false, 
        message: "Search query is required" 
      });
    }

    const packages = await Package.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { fromState: { $regex: query, $options: "i" } },
        { fromCity: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } }
      ],
      isActive: true
    })
      .sort({ createdAt: -1 })
      .select('-__v');

    res.json({ 
      success: true, 
      count: packages.length, 
      data: packages 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};