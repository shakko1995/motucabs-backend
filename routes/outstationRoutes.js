// // SiteMap Outstation Rourtes

// import express from "express";
// import {
//   getOutstations,
//   getOutstationBySlug,
//   addOutstation,
//   updateOutstation,
//   deleteOutstation,
// } from "../controllers/outstationController.js";

// const router = express.Router();

// router.get("/", getOutstations);
// router.get("/:slug", getOutstationBySlug);
// router.post("/", addOutstation);
// router.put("/:slug", updateOutstation);
// router.delete("/:slug", deleteOutstation);

// export default router;



import express from "express";
import {
  getOutstations,
  getOutstationBySlug,
  addOutstation,
  updateOutstation,
  deleteOutstation,
} from "../controllers/outstationController.js";

const router = express.Router();

/**
 * @route   GET /api/outstations
 * @desc    Get all outstations (sorted by latest)
 * @access  Public
 */
router.get("/", getOutstations);

/**
 * @route   GET /api/outstations/:slug
 * @desc    Get single outstation by slug
 * @access  Public
 */
router.get("/:slug", getOutstationBySlug);

/**
 * @route   POST /api/outstations
 * @desc    Add new outstation
 * @access  Admin
 */
// You can add auth middleware here later
router.post("/", addOutstation);

/**
 * @route   PUT /api/outstations/:slug
 * @desc    Update outstation by slug
 * @access  Admin
 */
router.put("/:slug", updateOutstation);

/**
 * @route   DELETE /api/outstations/:slug
 * @desc    Delete outstation by slug
 * @access  Admin
 */
router.delete("/:slug", deleteOutstation);

export default router;
