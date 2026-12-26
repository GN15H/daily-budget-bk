import type { Router } from "express";
import { controllers } from "./budgets.module.ts";

export function registerRoutes(budgetsRouter: Router) {
  budgetsRouter.get("/budgets", controllers.getBudgetsController.handle);
  budgetsRouter.get(
    "/budgets/:budgetId",
    controllers.getBudgetController.handle,
  );
  budgetsRouter.post(
    "/category",
    controllers.registerCategoryController.handle,
  );
}
