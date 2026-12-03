import { Router } from 'express';
import { createReview, deleteReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.post('/games/:id/reviews', protect, createReview);
router.delete('/reviews/:id', protect, deleteReview);
export default router;
