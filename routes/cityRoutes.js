const express = require("express");
const {
  getCities,
  getCityBySlug,
  addCity,
  updateCity,
  deleteCity,
} = require("../controllers/cityController");

const router = express.Router();

// GET all cities
router.get("/", getCities);

// GET single city by slug
router.get("/:slug", getCityBySlug);

// POST add city
router.post("/", addCity);

// PUT update city
router.put("/:slug", updateCity);

// DELETE remove city
router.delete("/:slug", deleteCity);

module.exports = router;
