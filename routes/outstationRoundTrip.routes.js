
// OutStation RoundTrip Routes

import express from "express";
import {
  createOutstationRoundTrip,
  getOutstationPackages,
  updateOutstationPackage,
  deleteOutstationPackage
} from "../controllers/outstationRoundTrip.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";

const router = express.Router();

// ✅ Admin can create package
router.post("/", adminAuth, createOutstationRoundTrip);

// ✅ Get packages (User & Admin both)
router.get("/", getOutstationPackages);

// ✅ Admin can update or delete
router.put("/:id", adminAuth, updateOutstationPackage);
router.delete("/:id", adminAuth, deleteOutstationPackage);

export default router;

