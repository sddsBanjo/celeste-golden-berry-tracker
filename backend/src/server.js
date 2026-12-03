import express, { Router } from "express";
import { dbConnect, dbDisconnect } from "./config/database.js";
import { cors } from "./middlewares/cors.js";
import { notFoundHandler } from "./middlewares/errorHandler.js";
import chapterRoutes from "./routes/chapterRoutes.js";
import playthroughRoutes from "./routes/playthroughRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";

function log(message) {
    console.log(`[${new Date().toLocaleString("pt-BR")}] ${message}`);
}

process.loadEnvFile();

const app = express();
const port = process.env.PORT || 3000;
app.use(cors);
app.use(express.json());

const apiRouter = Router();
apiRouter.get("/health", (req, res) => {
    res.json({ status: "ok" });
});
apiRouter.use("/chapters", chapterRoutes);
apiRouter.use("/playthroughs", playthroughRoutes);
apiRouter.use("/sessions", sessionRoutes);

app.use("/api", apiRouter);
app.use(notFoundHandler);

let server;
let shuttingDown = false;

async function start() {
    try {
        await dbConnect();

        server = app.listen(port, () => {
            log(`Server running at http://localhost:${port}.`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

async function shutdown() {
    if (shuttingDown) return;
    
    shuttingDown = true;
    console.log();
    log("Shutdown initialized.")
    
    try {
        if (server) {
            log("Closing HTTP server...");

            const serverClosed = new Promise((resolve) => {
                server.close(resolve);
            });

            server.closeAllConnections();

            await serverClosed;
            log("HTTP server closed.");
        }

        log("Disconnecting from MongoDB...");
        await dbDisconnect();
        log("MongoDB disconnected.");
    } catch (error) {
        console.error("Error during shutdown:", error);
        process.exitCode = 1;
    } finally {
        log("Shutdown complete. Exiting process.");
        process.exit();
    }
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

start();