import type { Router } from "express";
import { GetBudgetParamsDto } from "./schemas/get-budget.dto.ts";
import {
  RegisterCategoryParamsDto,
  RegisterCategoryReqBodyDto,
} from "./schemas/register-category.dto.ts";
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
import { pathParamsValidator } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/path-params-validator.ts";
import { requestBodyValidator } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/req-body-validator.ts";
import {
  GetMonthBudgetParamsDto,
  GetMonthBudgetQueryDto,
} from "./schemas/get-month-budget.dto.ts";
import { queryParamsValidator } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/query-params-validator.ts";
import {
  AddBudgetMemberParamsDto,
  AddBudgetMemberReqBodyDto,
} from "./schemas/add-budget-member.dto.ts";
import type { ControllersList } from "./controllers.list.ts";
import {
  UpdateCategoryParamsDto,
  UpdateCategoryReqBodyDto,
} from "./schemas/update-category.dto.ts";
import {
  UpdateExpenseParamsDto,
  UpdateExpenseReqBodyDto,
} from "./schemas/update-expense.dto.ts";
import { DeleteExpenseParamsDto } from "./schemas/delete-expense.dto.ts";

export function registerBudgetRoutes(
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
    "/budgets/:budgetId/month-budgets/:monthBudgetId/expenses",
    pathParamsValidator(GetMonthExpensesParamsDto),
    controllers.getMonthExpenseController.handle,
  );
  budgetsRouter.get(
    "/budgets/:budgetId/month-budgets",
    pathParamsValidator(GetMonthBudgetParamsDto),
    queryParamsValidator(GetMonthBudgetQueryDto),
    controllers.getMonthBudgetController.handle,
  );
  budgetsRouter.post(
    "/budgets",
    requestBodyValidator(RegisterBudgetReqBodyDto),
    controllers.registerBudgetController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/members",
    pathParamsValidator(AddBudgetMemberParamsDto),
    requestBodyValidator(AddBudgetMemberReqBodyDto),
    controllers.addBudgetMemberController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/categories",
    pathParamsValidator(RegisterCategoryParamsDto),
    requestBodyValidator(RegisterCategoryReqBodyDto),
    controllers.registerCategoryController.handle,
  );
  budgetsRouter.put(
    "/budgets/:budgetId/categories/:categoryId",
    pathParamsValidator(UpdateCategoryParamsDto),
    requestBodyValidator(UpdateCategoryReqBodyDto),
    controllers.updateCategoryController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/month-budgets",
    pathParamsValidator(RegisterMonthBudgetParamsDto),
    requestBodyValidator(RegisterMonthBudgetReqBodyDto),
    controllers.registerMonthBudgetController.handle,
  );
  budgetsRouter.post(
    "/budgets/:budgetId/month-budgets/:monthBudgetId/expenses",
    pathParamsValidator(RegisterExpenseParamsDto),
    requestBodyValidator(RegisterExpenseReqBodyDto),
    controllers.registerExpenseController.handle,
  );
  budgetsRouter.put(
    "/budgets/:budgetId/month-budgets/:monthBudgetId/expenses/:expenseId",
    pathParamsValidator(UpdateExpenseParamsDto),
    requestBodyValidator(UpdateExpenseReqBodyDto),
    controllers.updateExpenseController.handle,
  );
  budgetsRouter.delete(
    "/budgets/:budgetId/month-budgets/:monthBudgetId/expenses/:expenseId",
    pathParamsValidator(DeleteExpenseParamsDto),
    controllers.deleteExpenseController.handle,
  );
}
