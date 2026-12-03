import { Router } from 'express';
import { getLibrary, saveLibraryItem, removeLibraryItem } from '../controllers/libraryController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/', getLibrary);
router.post('/', saveLibraryItem);
router.delete('/:gameId', removeLibraryItem);
export default router;
