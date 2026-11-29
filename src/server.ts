import express, { type Express } from "express";
import jobs from "./routes/routes.ts";
import { errorHandler, logger } from "./middleware/logger.ts";
import { notFoundHandler } from "./middleware/notFoundHandler.ts";

const port = process.env.PORT || 3000;

const app: Express = express();

app.use(logger);
app.use(express.json());
app.use(jobs);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
