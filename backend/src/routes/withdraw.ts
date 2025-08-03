import { Router } from 'express';
import { withdraw } from '../controllers/withdraw';
const router = Router();
router.post('/', withdraw);
export default router;
