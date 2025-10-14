import express from 'express';
import {
  createDestination,
  getAllDestinations,
  getDestination,
  updateDestination,
  deleteDestination,
} from '../controllers/destinationController.js';
import upload from "../middlewares/multerMiddleware.js";

const router = express.Router();

router
  .route('/')
  .get(getAllDestinations)
  .post(upload.single('image'), createDestination);

router
  .route('/:id')
  .get(getDestination)
  .patch(upload.single('image'), updateDestination)
  .delete(deleteDestination);

export default router;
