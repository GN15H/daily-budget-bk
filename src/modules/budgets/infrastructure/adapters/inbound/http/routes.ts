import type { Router } from "express";
import type { ControllersList } from "./controllers/controllers.list.ts";
import { pathParamsValidator } from "./middleware/path-params-validator.ts";
import { GetBudgetParamsDto } from "./schemas/get-budget.dto.ts";
import {
  RegisterCategoryParamsDto,
  RegisterCategoryReqBodyDto,
} from "./schemas/register-category.dto.ts";
import { requestBodyValidator } from "./middleware/req-body-validator.ts";
import { RegisterBudgetReqBodyDto } from "./schemas/register-budget.dto.ts";
import {
  RegisterMonthBudgetParamsDto,
  RegisterMonthBudgetReqBodyDto,
} from "./schemas/register-month-budget.dto.ts";
import {
  RegisterExpenseParamsDto,
  RegisterExpenseReqBodyDto,
} from "./schemas/register-expense.dto.ts";
import { GetMonthExpensesParamsDto } from "./schemas/get-month-expenses.dto.ts";

export function registerRoutes(
  budgetsRouter: Router,
  controllers: ControllersList,
) {
  budgetsRouter.get("/budgets", controllers.getBudgetsController.handle);
  budgetsRouter.get(
    "/budgets/:budgetId",
    pathParamsValidator(GetBudgetParamsDto),
    controllers.getBudgetController.handle,
  );
  budgetsRouter.get(
    "/month-budgets/:monthBudgetId/expenses",
    pathParamsValidator(GetMonthExpensesParamsDto),
    controllers.getMonthExpenseController.handle,
  );
  budgetsRouter.post(
    "/budgets",
    requestBodyValidator(RegisterBudgetReqBodyDto),
    controllers.registerBudgetController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/categories",
    pathParamsValidator(RegisterCategoryParamsDto),
    requestBodyValidator(RegisterCategoryReqBodyDto),
    controllers.registerCategoryController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/month-budgets",
    pathParamsValidator(RegisterMonthBudgetParamsDto),
    requestBodyValidator(RegisterMonthBudgetReqBodyDto),
    controllers.registerMonthBudgetController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/month-budgets/:monthBudgetId/categories/:categoryId/expenses",
    pathParamsValidator(RegisterExpenseParamsDto),
    requestBodyValidator(RegisterExpenseReqBodyDto),
    controllers.registerExpenseController.handle,
  );
}
