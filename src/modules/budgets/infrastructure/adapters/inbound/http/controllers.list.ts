import type { AddBudgetMemberController } from "./controllers/add-budget-member.controller.ts";
import type { GetBudgetController } from "./controllers/get-budget.controller.ts";
import type { GetBudgetsController } from "./controllers/get-budgets.controller.ts";
import type { GetMonthBudgetController } from "./controllers/get-month-budget.controller.ts";
import type { GetMonthExpensesController } from "./controllers/get-month-expenses.controller.ts";
import type { RegisterBudgetController } from "./controllers/register-budget.controller.ts";
import type { RegisterCategoryController } from "./controllers/register-category.controller.ts";
import type { RegisterExpenseController } from "./controllers/register-expense.controller.ts";
import type { RegisterMonthBudgetController } from "./controllers/register-month-budget.controller.ts";

export type ControllersList = {
  getBudgetController: GetBudgetController;
  getBudgetsController: GetBudgetsController;
  getMonthExpenseController: GetMonthExpensesController;
  getMonthBudgetController: GetMonthBudgetController;
  registerCategoryController: RegisterCategoryController;
  registerBudgetController: RegisterBudgetController;
  registerMonthBudgetController: RegisterMonthBudgetController;
  registerExpenseController: RegisterExpenseController;
  addBudgetMemberController: AddBudgetMemberController;
};
