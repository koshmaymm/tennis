const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;
const hits = new Map();

export const rateLimit = (req, res, next) => {
    const now = Date.now();
    const entry = hits.get(req.ip);

    if (!entry || now - entry.start > WINDOW_MS) {
        hits.set(req.ip, { start: now, count: 1 });
        next();
        return;
    }

    entry.count += 1;
    if (entry.count > MAX_REQUESTS) {
        res.status(429).json({ error: "Too many requests" });
        return;
    }

    next();
};
