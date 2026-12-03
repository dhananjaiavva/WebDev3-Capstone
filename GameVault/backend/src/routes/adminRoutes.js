import { Router } from 'express';
import { listUsers, updateUserRole } from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.use(protect, adminOnly);
router.get('/users', listUsers);
router.patch('/users/:id/role', updateUserRole);
export default router;
