import express from "express";
import authRoutes from "./auth.routes.js";
import businessRoutes from "./business.routes.js";
import reviewRoutes from "./reviewRoutes.js";
import adminRoutes from "./admin.routes.js";
import rideRoutes from "./rideRoutes.js";
import locationRoutes from "./location.routes.js";


const router = express.Router();

router.use("/auth", authRoutes);
router.use("/business", businessRoutes);
router.use("/reviews", reviewRoutes);
router.use("/admin", adminRoutes);
router.use("/api/rides", rideRoutes);
router.use("/locations", locationRoutes);

export default router;
