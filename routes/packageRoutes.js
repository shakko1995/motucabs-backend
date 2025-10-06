// import express from "express";
// import {
//   createPackage,
//   updatePackage,
//   deletePackage,
//   getAllPackages,
//   getSinglePackage
// } from "../controllers/packageController.js";

// const router = express.Router();

// /* Admin Routes */
// router.post("/create", createPackage);
// router.put("/update/:id", updatePackage);
// router.delete("/delete/:id", deletePackage);

// /* Public Routes */
// router.get("/all", getAllPackages);
// router.get("/:slug", getSinglePackage);

// export default router;



import express from "express";
import {
  createPackage,
  updatePackage,
  deletePackage,
  getAllPackages,
  getSinglePackage,
  getPackageById,
  getFeaturedPackages,
  searchPackages
} from "../controllers/packageController.js";
import { adminAuth } from "../middlewares/adminAuth.js"; 

const router = express.Router();

/* ==========================================
   PUBLIC ROUTES
=========================================== */

// Get all packages with optional filters
router.get("/all", getAllPackages);

// Get featured packages
router.get("/featured", getFeaturedPackages);

// Search packages
router.get("/search", searchPackages);

// Get single package by slug (must be after other /xxx routes)
router.get("/:slug", getSinglePackage);

/* ==========================================
   ADMIN ROUTES (Protected)
=========================================== */

// Create new package
router.post("/create", adminAuth, createPackage);

// Update package
router.put("/update/:id", adminAuth, updatePackage);

// Delete package
router.delete("/delete/:id", adminAuth, deletePackage);

// Get single package by ID (for admin editing)
router.get("/admin/:id", adminAuth, getPackageById);

export default router;
