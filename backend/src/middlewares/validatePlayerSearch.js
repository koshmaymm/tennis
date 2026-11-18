import { NAME_PATTERN, PAGE_PATTERN } from "../constants/patterns.js";

export const validatePlayerSearch = (req, res, next) => {
    const { search, page } = req.query;

    if (typeof search !== "string" || !NAME_PATTERN.test(search)) {
        res.status(400).json({
            error: "search must be 1-50 letters, spaces, apostrophes or hyphens",
        });
        return;
    }

    if (
        page !== undefined &&
        (typeof page !== "string" || !PAGE_PATTERN.test(page))
    ) {
        res.status(400).json({ error: "page must be a positive integer" });
        return;
    }

    next();
};
