// // // SiteMap Outstation Rourtes

// import express from "express";
// import multer from "multer";
// import {
//   getOutstations,
//   getOutstationBySlug,
//   addOutstation,
//   updateOutstation,
//   deleteOutstation,
// } from "../controllers/outstationController.js";

// const router = express.Router();

// // Multer setup for handling section images
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/sections/"); // Make sure this folder exists
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + "-" + file.originalname);
//   },
// });
// const upload = multer({ storage });

// /**
//  * @route   GET /api/outstations
//  * @desc    Get all outstations (sorted by latest)
//  * @access  Public
//  */
// router.get("/", getOutstations);

// /**
//  * @route   GET /api/outstations/:slug
//  * @desc    Get single outstation by slug
//  * @access  Public
//  */
// router.get("/:slug", getOutstationBySlug);

// /**
//  * @route   POST /api/outstations
//  * @desc    Add new outstation with section images
//  * @access  Admin
//  */
// router.post("/", upload.array("sectionImages"), addOutstation);

// /**
//  * @route   PUT /api/outstations/:slug
//  * @desc    Update outstation by slug with section images
//  * @access  Admin
//  */
// router.put("/:slug", upload.array("sectionImages"), updateOutstation);

// /**
//  * @route   DELETE /api/outstations/:slug
//  * @desc    Delete outstation by slug
//  * @access  Admin
//  */
// router.delete("/:slug", deleteOutstation);

// export default router;

import express from "express";
import {
  getOutstations,
  getOutstationBySlug,
  addOutstation,
  updateOutstation,
  deleteOutstation
} from "../controllers/outstationController.js";
import upload from "../middlewares/multerMiddleware.js";

const router = express.Router();

router.get("/", getOutstations);
router.get("/:slug", getOutstationBySlug);
router.post("/", upload.array("sectionImages"), addOutstation);
router.put("/:slug", upload.array("sectionImages"), updateOutstation);
router.delete("/:slug", deleteOutstation);

export default router;

