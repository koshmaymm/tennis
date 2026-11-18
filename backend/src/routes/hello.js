import { Router } from "express";
import { getHello } from "../controllers/index.js";
import { validateName } from '../middlewares/index.js';

const router = Router();

router.use(validateName);

router.get("/", getHello);

export default router;
