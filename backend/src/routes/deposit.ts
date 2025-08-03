import { Router } from 'express';
import { deposit } from '../controllers/deposit';
const router = Router();
router.post('/', deposit);
export default router;
