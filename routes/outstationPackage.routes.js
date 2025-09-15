import express from "express";
import { 
  createOutstationPackage,
  getAllOutstationPackages,
  filterOutstationPackages,
  updateOutstationPackage,
  deleteOutstationPackage
} from "../controllers/outstationPackage.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";

const router = express.Router();

router.post("/", adminAuth, createOutstationPackage);   
router.get("/", getAllOutstationPackages);
router.get("/filter", filterOutstationPackages);
router.put("/:id", adminAuth, updateOutstationPackage); 
router.delete("/:id", adminAuth, deleteOutstationPackage); 

export default router;
