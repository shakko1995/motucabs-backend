import express from "express";
import {
  createPackage,
  updatePackage,
  deletePackage,
  getAllPackages,
  getSinglePackage
} from "../controllers/packageController.js";

const router = express.Router();

/* Admin Routes */
router.post("/create", createPackage);
router.put("/update/:id", updatePackage);
router.delete("/delete/:id", deletePackage);

/* Public Routes */
router.get("/all", getAllPackages);
router.get("/:slug", getSinglePackage);

export default router;
