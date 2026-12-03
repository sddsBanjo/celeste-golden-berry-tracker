export function cors(req, res, next) {
    res.set("Access-Control-Allow-Origin", process.env.CORS_ORIGIN || "http://localhost:5173");
    res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(204).send();
    }

    next();
}
