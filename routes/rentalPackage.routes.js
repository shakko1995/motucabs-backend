import express from "express";
import {
  createRentalPackage,
  getAllRentalPackages,
  getRentalPackagesByFilter,
  updateRentalPackage,
  deleteRentalPackage,
} from "../controllers/rentalPackage.controller.js";

import { adminAuth } from "../middlewares/adminAuth.js"; 
const router = express.Router();

// Admin Routes
router.post("/", adminAuth, createRentalPackage);
router.put("/:id", adminAuth, updateRentalPackage);
router.delete("/:id", adminAuth, deleteRentalPackage);

// Public Routes
router.get("/", getAllRentalPackages);
router.get("/filter", getRentalPackagesByFilter);

export default router;

