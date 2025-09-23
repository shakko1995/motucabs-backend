// const express = require("express");
// const {
//   getCities,
//   getCityBySlug,
//   addCity,
//   updateCity,
//   deleteCity,
// } = require("../controllers/cityController");

// const router = express.Router();

// router.get("/", getCities);
// router.get("/:slug", getCityBySlug);
// router.post("/", addCity);
// router.put("/:slug", updateCity);
// router.delete("/:slug", deleteCity);

// module.exports = router;


import express from "express";
import { getCities, getCityBySlug, addCity, updateCity, deleteCity } from "../controllers/cityController.js";

const router = express.Router();

router.get("/", getCities);
router.get("/:slug", getCityBySlug);
router.post("/", addCity);
router.put("/:slug", updateCity);
router.delete("/:slug", deleteCity);

export default router; // ✅ default export

