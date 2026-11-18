import { Router } from 'express';
import { getHealth } from '../controllers/index.js';
import { noCache } from '../middlewares/index.js';

const router = Router();

router.use(noCache);

router.get('/', getHealth);

export default router;
