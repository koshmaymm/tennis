import { NAME_PATTERN } from "../constants/patterns.js";

export const validateName = (req, res, next) => {
    const { name } = req.query;

    if (
        name !== undefined &&
        (typeof name !== "string" || !NAME_PATTERN.test(name))
    ) {
        res.status(400).json({
            error: "name must be 1-50 letters, spaces, apostrophes or hyphens",
        });
        return;
    }

    next();
};
