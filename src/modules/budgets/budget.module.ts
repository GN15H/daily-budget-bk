import express, { type RequestHandler } from "express";
import { applicationErrorHandler } from "../../shared/infrastructure/adapters/inbound/http/middleware/error-handler.ts";
import { GetBudgetHandler } from "./application/use-cases/get-budget/get-budget.handler.ts";
import { GetBudgetsHandler } from "./application/use-cases/get-budgets/get-budgets.handler.ts";
import { GetMonthExpensesHandler } from "./application/use-cases/get-months-expenses/get-months-expense.handler.ts";
import { RegisterBudgetHandler } from "./application/use-cases/register-budget/register-budget.handler.ts";
import { RegisterCategoryHandler } from "./application/use-cases/register-category/register-category.handler.ts";
import { RegisterExpenseHandler } from "./application/use-cases/register-expense/register-expense.handler.ts";
import { RegisterMonthBudgetHandler } from "./application/use-cases/register-month-budget/register-month-budget.handler.ts";
import { GetBudgetController } from "./infrastructure/adapters/inbound/http/controllers/get-budget.controller.ts";
import { GetBudgetsController } from "./infrastructure/adapters/inbound/http/controllers/get-budgets.controller.ts";
import { GetMonthExpensesController } from "./infrastructure/adapters/inbound/http/controllers/get-month-expenses.controller.ts";
import { RegisterBudgetController } from "./infrastructure/adapters/inbound/http/controllers/register-budget.controller.ts";
import { RegisterCategoryController } from "./infrastructure/adapters/inbound/http/controllers/register-category.controller.ts";
import { RegisterExpenseController } from "./infrastructure/adapters/inbound/http/controllers/register-expense.controller.ts";
import { RegisterMonthBudgetController } from "./infrastructure/adapters/inbound/http/controllers/register-month-budget.controller.ts";
import { budgetStatusByCode } from "./infrastructure/adapters/inbound/http/middleware/error-handler.ts";
import { registerBudgetRoutes } from "./infrastructure/adapters/inbound/http/routes.ts";
import { InMemoryBudgetRepositoryAdapter } from "./infrastructure/adapters/outbound/in-memory-budget.repository.ts";
import { InMemoryExpenseRepositoryAdapter } from "./infrastructure/adapters/outbound/in-memory-expense.repository.ts";
import { InMemoryMonthBudgetRepositoryAdapter } from "./infrastructure/adapters/outbound/in-memory-month-budget.repository.ts";
import { GetMonthBudgetController } from "./infrastructure/adapters/inbound/http/controllers/get-month-budget.controller.ts";
import { GetMonthBudgetHandler } from "./application/use-cases/get-month-budget/get-month-budget.handler.ts";
import { AddBudgetMemberController } from "./infrastructure/adapters/inbound/http/controllers/add-budget-member.controller.ts";
import { AddBudgetMemberHandler } from "./application/use-cases/add-budget-member/add-budget-member.handler.ts";
import type { ControllersList } from "./infrastructure/adapters/inbound/http/controllers.list.ts";
import { UpdateCategoryController } from "./infrastructure/adapters/inbound/http/controllers/update-category.controller.ts";
import { UpdateCategoryHandler } from "./application/use-cases/update-category/update-category.handler.ts";
import { UpdateExpenseController } from "./infrastructure/adapters/inbound/http/controllers/update-expense.controller.ts";
import { UpdateExpenseHandler } from "./application/use-cases/update-expense/update-expense.handler.ts";
import { DeleteExpenseController } from "./infrastructure/adapters/inbound/http/controllers/delete-expense.controller.ts";
import { DeleteExpenseHandler } from "./application/use-cases/delete-expense/delete-expense.handler.ts";
import type { UserProfileReaderPort } from "./application/ports/outbound/user-profile-reader.port.ts";

export function createBudgetModule({
  guard,
  userReader,
}: {
  guard: RequestHandler;
  userReader: UserProfileReaderPort;
}) {
  const router = express.Router();

  const repositories = {
    budgetsRepository: new InMemoryBudgetRepositoryAdapter(),
    monthBudgetsRepository: new InMemoryMonthBudgetRepositoryAdapter(),
    expenseRepository: new InMemoryExpenseRepositoryAdapter(),
  };
  const handlers = {
    getBudgetHandler: new GetBudgetHandler(
      repositories.budgetsRepository,
      userReader,
    ),
    getBudgetsHandler: new GetBudgetsHandler(repositories.budgetsRepository),
    getMonthExpensesHandler: new GetMonthExpensesHandler(
      repositories.expenseRepository,
      repositories.monthBudgetsRepository,
      repositories.budgetsRepository,
    ),
    getMonthBudgetHandler: new GetMonthBudgetHandler(
      repositories.monthBudgetsRepository,
      repositories.budgetsRepository,
    ),
    addBudgetMemberHandler: new AddBudgetMemberHandler(
      repositories.budgetsRepository,
    ),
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
    updateCategoryHandler: new UpdateCategoryHandler(
      repositories.budgetsRepository,
    ),
    updateExpenseHandler: new UpdateExpenseHandler(
      repositories.monthBudgetsRepository,
      repositories.budgetsRepository,
      repositories.expenseRepository,
    ),
    deleteExpenseHandler: new DeleteExpenseHandler(
      repositories.budgetsRepository,
      repositories.monthBudgetsRepository,
      repositories.expenseRepository,
    ),
  };

  const controllers: ControllersList = {
    getBudgetController: new GetBudgetController(handlers.getBudgetHandler),
    getBudgetsController: new GetBudgetsController(handlers.getBudgetsHandler),
    getMonthExpenseController: new GetMonthExpensesController(
      handlers.getMonthExpensesHandler,
    ),
    getMonthBudgetController: new GetMonthBudgetController(
      handlers.getMonthBudgetHandler,
    ),
    addBudgetMemberController: new AddBudgetMemberController(
      handlers.addBudgetMemberHandler,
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
    updateCategoryController: new UpdateCategoryController(
      handlers.updateCategoryHandler,
    ),
    updateExpenseController: new UpdateExpenseController(
      handlers.updateExpenseHandler,
    ),
    deleteExpenseController: new DeleteExpenseController(
      handlers.deleteExpenseHandler,
    ),
  };

  router.use(guard);

  registerBudgetRoutes(router, controllers);

  router.use(applicationErrorHandler(budgetStatusByCode));

  return { router };
}
