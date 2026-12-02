import {
    RATE_LIMIT_WINDOW_MS,
    RATE_LIMIT_MAX_REQUESTS,
} from "../constants/limits.js";

const hits = new Map();

export const rateLimit = (req, res, next) => {
    const now = Date.now();
    const entry = hits.get(req.ip);

    if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
        hits.set(req.ip, { start: now, count: 1 });
        next();
        return;
    }

    entry.count += 1;
    if (entry.count > RATE_LIMIT_MAX_REQUESTS) {
        res.status(429).json({ error: "Too many requests" });
        return;
    }

    next();
};
