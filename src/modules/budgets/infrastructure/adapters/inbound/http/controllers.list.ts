import type { AddBudgetMemberController } from "./controllers/add-budget-member.controller.ts";
import type { DeleteExpenseController } from "./controllers/delete-expense.controller.ts";
import type { GetBudgetController } from "./controllers/get-budget.controller.ts";
import type { GetBudgetsController } from "./controllers/get-budgets.controller.ts";
import type { GetMonthBudgetController } from "./controllers/get-month-budget.controller.ts";
import type { GetMonthExpensesController } from "./controllers/get-month-expenses.controller.ts";
import type { RegisterBudgetController } from "./controllers/register-budget.controller.ts";
import type { RegisterCategoryController } from "./controllers/register-category.controller.ts";
import type { RegisterExpenseController } from "./controllers/register-expense.controller.ts";
import type { RegisterMonthBudgetController } from "./controllers/register-month-budget.controller.ts";
import type { UpdateCategoryController } from "./controllers/update-category.controller.ts";
import type { UpdateExpenseController } from "./controllers/update-expense.controller.ts";

export type ControllersList = {
  getBudgetController: GetBudgetController;
  getBudgetsController: GetBudgetsController;
  getMonthExpenseController: GetMonthExpensesController;
  getMonthBudgetController: GetMonthBudgetController;
  addBudgetMemberController: AddBudgetMemberController;
  registerCategoryController: RegisterCategoryController;
  registerBudgetController: RegisterBudgetController;
  registerMonthBudgetController: RegisterMonthBudgetController;
  registerExpenseController: RegisterExpenseController;
  updateCategoryController: UpdateCategoryController;
  updateExpenseController: UpdateExpenseController;
  deleteExpenseController: DeleteExpenseController;
};
