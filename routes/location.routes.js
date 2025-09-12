import express from "express";
import { searchLocation ,addLocation} from "../controllers/locationController.js";

const router = express.Router();

router.get("/search", searchLocation);
router.post("/", addLocation);

export default router;
