import express from "express";
import { GetBudgetHandler } from "../../../../application/use-cases/get-budget/get-budget.handler.ts";
import { GetBudgetsHandler } from "../../../../application/use-cases/get-budgets/get-budgets.handler.ts";
import { RegisterCategoryHandler } from "../../../../application/use-cases/register-category/register-category.handler.ts";
import { budgetStatusByCode } from "./middleware/error-handler.ts";
import { GetBudgetController } from "./controllers/get-budget.controller.ts";
import { GetBudgetsController } from "./controllers/get-budgets.controller.ts";
import { RegisterCategoryController } from "./controllers/register-category.controller.ts";
import { registerRoutes } from "./routes.ts";
import type { ControllersList } from "./controllers/controllers.list.ts";
import { InMemoryBudgetRepositoryAdapter } from "../../outbound/in-memory-budget.repository.ts";
import { RegisterBudgetController } from "./controllers/register-budget.controller.ts";
import { RegisterBudgetHandler } from "../../../../application/use-cases/register-budget/register-budget.handler.ts";
import { RegisterMonthBudgetController } from "./controllers/register-month-budget.controller.ts";
import { InMemoryMonthBudgetRepositoryAdapter } from "../../outbound/in-memory-month-budget.repository.ts";
import { RegisterMonthBudgetHandler } from "../../../../application/use-cases/register-month-budget/register-month-budget.handler.ts";
import { InMemoryExpenseRepositoryAdapter } from "../../outbound/in-memory-expense.repository.ts";
import { RegisterExpenseHandler } from "../../../../application/use-cases/register-expense/register-expense.handler.ts";
import { RegisterExpenseController } from "./controllers/register-expense.controller.ts";
import { GetMonthExpensesHandler } from "../../../../application/use-cases/get-months-expenses/get-months-expense.handler.ts";
import { GetMonthExpensesController } from "./controllers/get-month-expenses.controller.ts";
import { applicationErrorHandler } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/error-handler.ts";
import { InMemoryIdentityProvider } from "../../../../../auth/infrastructure/adapters/outbound/identity-provider/in-memory-identity.provider.ts";
import { authGuard } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/auth-guard.ts";

export const budgetsRouter = express.Router();

const identityVerifier = new InMemoryIdentityProvider();

const repositories = {
  budgetsRepository: new InMemoryBudgetRepositoryAdapter(),
  monthBudgetsRepository: new InMemoryMonthBudgetRepositoryAdapter(),
  expenseRepository: new InMemoryExpenseRepositoryAdapter(),
};
const handlers = {
  getBudgetHandler: new GetBudgetHandler(repositories.budgetsRepository),
  getBudgetsHandler: new GetBudgetsHandler(repositories.budgetsRepository),
  registerCategoryHandler: new RegisterCategoryHandler(
    repositories.budgetsRepository,
  ),
  registerBudgetHandler: new RegisterBudgetHandler(
    repositories.budgetsRepository,
  ),
  registerMonthBudgetHandler: new RegisterMonthBudgetHandler(
    repositories.monthBudgetsRepository,
    repositories.budgetsRepository,
  ),
  registerExpenseHandler: new RegisterExpenseHandler(
    repositories.monthBudgetsRepository,
    repositories.budgetsRepository,
    repositories.expenseRepository,
  ),
  getMonthExpensesHandler: new GetMonthExpensesHandler(
    repositories.expenseRepository,
    repositories.monthBudgetsRepository,
  ),
};

export const controllers: ControllersList = {
  getBudgetController: new GetBudgetController(handlers.getBudgetHandler),
  getBudgetsController: new GetBudgetsController(handlers.getBudgetsHandler),
  getMonthExpenseController: new GetMonthExpensesController(
    handlers.getMonthExpensesHandler,
  ),
  registerCategoryController: new RegisterCategoryController(
    handlers.registerCategoryHandler,
  ),
  registerBudgetController: new RegisterBudgetController(
    handlers.registerBudgetHandler,
  ),
  registerMonthBudgetController: new RegisterMonthBudgetController(
    handlers.registerMonthBudgetHandler,
  ),
  registerExpenseController: new RegisterExpenseController(
    handlers.registerExpenseHandler,
  ),
};

budgetsRouter.use(authGuard(identityVerifier));

registerRoutes(budgetsRouter, controllers);

budgetsRouter.use(applicationErrorHandler(budgetStatusByCode));
