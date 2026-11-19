import { HTTP_URL_PATTERN } from "../constants/patterns.js";

const isText = (value) => typeof value === "string" && value.trim() !== "";
const isNullable = (value, type) => value === null || typeof value === type;

// POST carries a player in the body; DELETE names one by its url.
export const validateTournamentPlayer = (req, res, next) => {
    if (req.method === "DELETE") {
        const { url } = req.query;

        if (typeof url !== "string" || !HTTP_URL_PATTERN.test(url)) {
            res.status(400).json({ error: "url must be a player url" });
            return;
        }

        next();
        return;
    }

    if (req.method !== "POST") {
        next();
        return;
    }

    const player = req.body ?? {};
    const valid =
        (isText(player.id) || Number.isInteger(player.id)) &&
        isText(player.name) &&
        typeof player.url === "string" &&
        HTTP_URL_PATTERN.test(player.url) &&
        isNullable(player.photo, "string") &&
        isNullable(player.rating, "number") &&
        isNullable(player.city, "string") &&
        isNullable(player.age, "number") &&
        isNullable(player.gender, "string") &&
        isNullable(player.tournaments, "number") &&
        isNullable(player.efficiency, "number");

    if (!valid) {
        res.status(400).json({ error: "body must be a player object" });
        return;
    }

    next();
};
