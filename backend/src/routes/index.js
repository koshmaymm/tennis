import { Router } from 'express';
import { requestId, requestLogger, cors } from '../middlewares/index.js';
import testRouter from './test.js';
import healthRouter from './health.js';
import helloRouter from './hello.js';
import playersRouter from './players.js';

const router = Router();

router.use(requestId);
router.use(requestLogger);
router.use(cors);

router.use('/test', testRouter);
router.use('/health', healthRouter);
router.use('/hello', helloRouter);
router.use('/players', playersRouter);

export default router;
