import Package from "../models/Package.js";
import slugify from "slugify";

/* ---------------------------------------
✅ CREATE NEW PACKAGE (Admin)
----------------------------------------*/
export const createPackage = async (req, res) => {
  try {
    const { title } = req.body;
    const slug = slugify(title, { lower: true });

    const newPackage = new Package({ ...req.body, slug });
    await newPackage.save();

    res.status(201).json({ success: true, message: "Package created", data: newPackage });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ---------------------------------------
✅ UPDATE PACKAGE (Admin)
----------------------------------------*/
export const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Package.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Package not found" });
    res.json({ success: true, message: "Package updated", data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ---------------------------------------
✅ DELETE PACKAGE (Admin)
----------------------------------------*/
export const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Package.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ success: false, message: "Package not found" });
    res.json({ success: true, message: "Package deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ---------------------------------------
✅ GET ALL PACKAGES (Public)
----------------------------------------*/
export const getAllPackages = async (req, res) => {
  try {
    const { fromState, minNights, maxNights } = req.query;

    const filter = {};
    if (fromState) filter.fromState = { $regex: fromState, $options: "i" };
    if (minNights && maxNights)
      filter.nights = { $gte: Number(minNights), $lte: Number(maxNights) };

    const packages = await Package.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: packages.length, data: packages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ---------------------------------------
✅ GET SINGLE PACKAGE BY SLUG (Public)
----------------------------------------*/
export const getSinglePackage = async (req, res) => {
  try {
    const { slug } = req.params;
    const pkg = await Package.findOne({ slug });
    if (!pkg) return res.status(404).json({ success: false, message: "Package not found" });
    res.json({ success: true, data: pkg });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
