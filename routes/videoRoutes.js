import express from "express";
import { getVideos, addVideo } from "../controllers/videoController.js";

const router = express.Router();

router.get("/", getVideos);

router.post("/", addVideo);

export default router;
