import { Router } from "express";
import {
    getTournamentPlayers,
    createTournamentPlayer,
    deleteTournamentPlayer,
} from "../controllers/index.js";
import { validateTournamentPlayer } from "../middlewares/index.js";

const router = Router();

router.use(validateTournamentPlayer);

router.get("/players", getTournamentPlayers);
router.post("/players", createTournamentPlayer);
router.delete("/players", deleteTournamentPlayer);

export default router;
