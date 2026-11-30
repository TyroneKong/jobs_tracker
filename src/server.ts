import express, { type Express } from "express";
import jobs from "./routes/routes.ts";
import { errorHandler, logger } from "./middleware/logger.ts";
import { notFoundHandler } from "./middleware/not-found-handler.ts";
import { startServer } from "./config/database.ts";

const app: Express = express();

app.use(logger);
app.use(express.json());
app.use(jobs);
app.use(notFoundHandler);
app.use(errorHandler);

startServer(app);
