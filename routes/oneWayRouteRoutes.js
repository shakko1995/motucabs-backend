import express from 'express';
import upload from '../middlewares/multerMiddleware.js'; 
import { adminAuth } from '../middlewares/adminAuth.js';  
import {
  getAllOneWayRoutes,
  getOneWayRouteBySlug,
  createOneWayRoute,
  updateOneWayRoute,
  deleteOneWayRoute,
  getGroupedOneWayRoutes,
  uploadRoutesFromSheet // <-- Import the new controller function
} from '../controllers/oneWayRouteController.js';

const router = express.Router();

// --- PUBLIC ROUTES ---
router.get('/grouped', getGroupedOneWayRoutes); 
router.get('/slug/:slug', getOneWayRouteBySlug);

// --- ADMIN ROUTES ---
router.get('/', adminAuth, getAllOneWayRoutes);
router.delete('/:id', adminAuth, deleteOneWayRoute);

// CREATE a route manually
router.post('/', adminAuth, upload.array('sectionImages'), createOneWayRoute);

// UPDATE a route manually
router.put('/:id', adminAuth, upload.array('sectionImages'), updateOneWayRoute);

// --- NEW ROUTE FOR EXCEL UPLOAD ---
// This route will handle the bulk upload from an Excel file.
// It uses `upload.single('routesFile')` to accept one file with the name 'routesFile'.
router.post(
  '/upload-sheet', 
  adminAuth, 
  upload.single('routesFile'), 
  uploadRoutesFromSheet
);

export default router;