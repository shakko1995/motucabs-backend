//  SiteMap Popular Routes

import express from 'express';
import upload from '../middlewares/multerMiddleware.js';
import {
  getAllPopularRoutes,
  getPopularRouteBySlug,
  createPopularRoute,
  updatePopularRoute,
  deletePopularRoute
} from '../controllers/popularRoute.controller.js';

const router = express.Router();

router.get('/', getAllPopularRoutes);
router.get('/:slug', getPopularRouteBySlug);
router.post('/', upload.array('sectionImages'), createPopularRoute); // FormData with files
router.put('/:id', upload.array('sectionImages'), updatePopularRoute);
router.delete('/:id', deletePopularRoute);

export default router;
