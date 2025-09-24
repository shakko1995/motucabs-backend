// SiteMap Use Rental Route

// routes/carRentalRoutes.js
import express from "express";
import {
  getCarRentals,
  getCarRentalBySlug,
  addCarRental,
  updateCarRental,
  deleteCarRental,
} from "../controllers/carRentalController.js";

const router = express.Router();

router.get("/", getCarRentals);
router.get("/:slug", getCarRentalBySlug);
router.post("/", addCarRental);
router.put("/:slug", updateCarRental);
router.delete("/:slug", deleteCarRental);

export default router;
