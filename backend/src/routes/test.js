import { Router } from 'express';
import { getTest } from '../controllers/index.js';
import { rateLimit } from '../middlewares/index.js';

const router = Router();

router.use(rateLimit);

router.get('/', getTest);

export default router;
