import express from 'express';
import { getTours, getTour, createTour, updateTour, deleteTour } from '../controllers/tourController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/', getTours);
router.get('/:id', getTour);
router.post('/', createTour);
router.put('/:id', updateTour);
router.delete('/:id', deleteTour);

export default router;