import express from "express";
import { searchLocation ,addLocation,searchAirports} from "../controllers/locationController.js";

const router = express.Router();

router.get("/search", searchLocation);
router.post("/", addLocation);
router.get("/search-airports", searchAirports);

export default router;
