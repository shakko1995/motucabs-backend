import express from "express";
import { submitHeroForm, getAllHeroForms } from "../controllers/heroController.js";

const router = express.Router();

// Route to submit form
router.post("/submit", submitHeroForm);

// Route to get all submissions (admin)
router.get("/all", getAllHeroForms);

export default router;
