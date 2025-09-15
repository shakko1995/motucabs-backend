import express from "express";
import {
  createAirportPackage,
  getAllAirportPackages,
  filterAirportPackages,
  updateAirportPackage,
  deleteAirportPackage
} from "../controllers/airportPackage.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";

const router = express.Router();

router.post("/", adminAuth, createAirportPackage);  
router.get("/", getAllAirportPackages);
router.get("/filter", filterAirportPackages);
router.put("/:id", adminAuth, updateAirportPackage); 
router.delete("/:id", adminAuth, deleteAirportPackage); 

export default router;
