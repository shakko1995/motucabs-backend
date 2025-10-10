import express from 'express';
import upload from '../middlewares/multerMiddleware.js'; 
import { adminAuth } from '../middlewares/adminAuth.js';  
import {
  getAllOneWayRoutes,
  getOneWayRouteBySlug,
  createOneWayRoute,
  updateOneWayRoute,
  deleteOneWayRoute,
  getGroupedOneWayRoutes // For the public accordion view
} from '../controllers/oneWayRouteController.js';

const router = express.Router();



// This route gets the data for the accordion view
router.get('/grouped', getGroupedOneWayRoutes); 

// This route gets the data for a single detailed route page
router.get('/slug/:slug', getOneWayRouteBySlug);




// GET all routes in a simple list for the admin
router.get('/', adminAuth, getAllOneWayRoutes);

// CREATE a new one-way route (handles image uploads)
router.post('/', adminAuth, upload.array('sectionImages'), createOneWayRoute);

// UPDATE an existing route (handles image uploads)
router.put('/:id', adminAuth, upload.array('sectionImages'), updateOneWayRoute);

// DELETE a route
router.delete('/:id', adminAuth, deleteOneWayRoute);


export default router;