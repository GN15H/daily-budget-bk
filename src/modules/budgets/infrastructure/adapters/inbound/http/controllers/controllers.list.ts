import type { GetBudgetController } from "./get-budget.controller.ts";
import type { GetBudgetsController } from "./get-budgets.controller.ts";
import type { RegisterBudgetController } from "./register-budget.controller.ts";
import type { RegisterCategoryController } from "./register-category.controller.ts";

export type ControllersList = {
  getBudgetController: GetBudgetController;
  getBudgetsController: GetBudgetsController;
  registerCategoryController: RegisterCategoryController;
  registerBudgetController: RegisterBudgetController;
};
