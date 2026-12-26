import { ApplicationError } from "../application.error.ts";

export class BudgetNotFoundError extends ApplicationError {
  code: string = "BUDGET_NOT_FOUND";
  constructor() {
    super("Budget not found");
  }
}
