import { Router } from 'express';
import { getWishlist, addWishlist, removeWishlist } from '../controllers/wishlistController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/', getWishlist);
router.post('/:gameId', addWishlist);
router.delete('/:gameId', removeWishlist);
export default router;
