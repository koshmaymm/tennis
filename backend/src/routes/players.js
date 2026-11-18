import { Router } from "express";
import { getPlayers, getLigasPlayers } from "../controllers/index.js";
import { validatePlayerSearch } from "../middlewares/index.js";

const router = Router();

router.use(validatePlayerSearch);

router.get("/", getPlayers);
router.get("/ligas", getLigasPlayers);

export default router;
