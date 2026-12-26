import express, { type Express, type Request, type Response } from "express";
import { budgetsRouter } from "./modules/budgets/budgets.module.ts";
import { InMemoryBudgetRepositoryAdapter } from "./modules/budgets/infrastructure/adapters/output/in-memory-budget.repository.ts";
import {
  applicationErrorHandler,
  domainErrorHandler,
  errorHandler,
} from "./middlewares/error-handler.ts";
import { pinoHttp } from "pino-http";
import { logger } from "./middlewares/logger.ts";

export const budgetsRepository = new InMemoryBudgetRepositoryAdapter();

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

app.use(domainErrorHandler);
app.use(applicationErrorHandler);
app.use(errorHandler);
