import express from "express";
import { GetBudgetHandler } from "../../../../application/use-cases/get-budget/get-budget.handler.ts";
import { GetBudgetsHandler } from "../../../../application/use-cases/get-budgets/get-budgets.handler.ts";
import { RegisterCategoryHandler } from "../../../../application/use-cases/register-category/register-category.handler.ts";
import {
  applicationErrorHandler,
  domainErrorHandler,
  errorHandler,
} from "./middleware/error-handler.ts";
import { InMemoryBudgetRepositoryAdapter } from "../../output/in-memory-budget.repository.ts";
import { GetBudgetController } from "./controllers/get-budget.controller.ts";
import { GetBudgetsController } from "./controllers/get-budgets.controller.ts";
import { RegisterCategoryController } from "./controllers/register-category.controller.ts";
import { registerRoutes } from "./routes.ts";

export const budgetsRouter = express.Router();

const repositories = {
  budgetsRepository: new InMemoryBudgetRepositoryAdapter(),
};
const handlers = {
  getBudgetHandler: new GetBudgetHandler(repositories.budgetsRepository),
  getBudgetsHandler: new GetBudgetsHandler(repositories.budgetsRepository),
  registerCategoryHandler: new RegisterCategoryHandler(
    repositories.budgetsRepository,
  ),
};
export const controllers = {
  getBudgetController: new GetBudgetController(handlers.getBudgetHandler),
  getBudgetsController: new GetBudgetsController(handlers.getBudgetsHandler),
  registerCategoryController: new RegisterCategoryController(
    handlers.registerCategoryHandler,
  ),
};

registerRoutes(budgetsRouter);

budgetsRouter.use(domainErrorHandler);
budgetsRouter.use(applicationErrorHandler);
budgetsRouter.use(errorHandler);
