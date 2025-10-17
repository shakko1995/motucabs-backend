import express from "express";
import authRoutes from "./auth.routes.js";
import businessRoutes from "./business.routes.js";
import reviewRoutes from "./reviewRoutes.js";
import adminRoutes from "./admin.routes.js";
import rideRoutes from "./rideRoutes.js";
import locationRoutes from "./location.routes.js";
import videoRoutes from "./videoRoutes.js";
import cityRoutes from "./cityRoutes.js";
import searchHistoryRoutes from "./searchHistory.routes.js";
import rentalPackageRoutes from "./rentalPackage.routes.js";
import outstationPackageRoutes from "./outstationPackage.routes.js";
import airportPackageRoutes from "./airportPackage.routes.js";
import outstationRoundTripRoutes from "./outstationRoundTrip.routes.js";
import bookingRoutes from './booking.routes.js';
import driverRoutes from './driver.routes.js';
import travelAgentRoutes from './travelAgent.routes.js';
import internationalPartnerRoutes from './internationalPartner.routes.js';
import adminPageRoutes from "./adminPage.routes.js";
import airportRoutes from "./airport.routes.js";
import carRentalRoutes from "./carRentalRoutes.js";
import outstationRoutes from "./outstationRoutes.js";
import popularRouteRoutes from "./popularRoute.routes.js";
import jobRoutes from './job.routes.js';
import applicationRoutes from './application.routes.js';
import newsRoutes from './news.routes.js'; 
import blogRoutes from "./blogRoutes.js";
import faqRoutes from "./faqRoutes.js";
import packageRoutes from "./packageRoutes.js";
import oneWayRouteRoutes from './oneWayRouteRoutes.js';
import vendorPartnerRoutes from "./vendorPartnerRoutes.js";
import driverPartnerRoutes from "./driverPartnerRoutes.js";
import carAttachmentRoutes from "./carAttachmentRoutes.js";
import tempoTravellerRoutes from "./tempoTravellerRoutes.js";
import TempoTraveller from "./tempooTravellerRouteRoutes.js";
import heroRoute from "./heroRoutes.js";
import destinationRoutes from "./destinationRoutes.js";







const router = express.Router();

router.use("/auth", authRoutes);

router.use("/reviews", reviewRoutes);
router.use("/admin", adminRoutes);

router.use("/rides", rideRoutes);
router.use("/locations", locationRoutes);
router.use("/videos", videoRoutes);
router.use("/cities", cityRoutes);
router.use("/search-history", searchHistoryRoutes);
router.use("/rental-packages", rentalPackageRoutes);
router.use("/outstation-packages", outstationPackageRoutes);
router.use("/airport-packages", airportPackageRoutes);
router.use("/outstation-roundtrip", outstationRoundTripRoutes);
router.use("/bookings", bookingRoutes);
router.use("/pages", adminPageRoutes); // Admin Page Routes for custom page Design
router.use("/airport-transfer", airportRoutes);
router.use("/car-rentals", carRentalRoutes);
router.use("/outstations", outstationRoutes);
router.use("/book-taxi", popularRouteRoutes);
router.use("/jobs", jobRoutes);
router.use("/applications", applicationRoutes);
router.use("/news", newsRoutes);
router.use("/blogs", blogRoutes);
router.use("/faqs", faqRoutes);
router.use("/packages", packageRoutes);
router.use('/one-way-routes', oneWayRouteRoutes);
router.use('/vendor-partner', vendorPartnerRoutes);
router.use('/driver-partner', driverPartnerRoutes);
router.use('/car-attachment', carAttachmentRoutes);
router.use('/tempo-traveller', tempoTravellerRoutes);
router.use('/tempo-travellers', TempoTraveller);
router.use('/destinations', destinationRoutes);

router.use('/hero', heroRoute);




// Form Sections
router.use("/business", businessRoutes);
router.use("/drivers", driverRoutes); 
router.use("/travel-agents", travelAgentRoutes);
router.use("/international-partners", internationalPartnerRoutes);



export default router;
