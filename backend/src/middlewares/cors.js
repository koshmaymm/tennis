import corsMiddleware from "cors";

const allowedOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

export const cors = corsMiddleware({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-Request-Id"],
});
