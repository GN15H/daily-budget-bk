import express, { type Express, type Request, type Response } from "express";
import { pinoHttp } from "pino-http";
import { logger } from "./middlewares/logger.ts";
import { budgetsRouter } from "./modules/budgets/infrastructure/adapters/inbound/http/budgets.module.ts";
import { errorHandler } from "./middlewares/error-handler.ts";

const app: Express = express();
const port = 3000;

app.use(pinoHttp({ logger }));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.use("/daily-budget", budgetsRouter);
app.use(errorHandler);
