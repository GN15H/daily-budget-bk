import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class MonthBudgetNotFoundError extends ApplicationError {
  code: string = "MONTH_BUDGET_NOT_FOUND";
  constructor() {
    super("Month budget not found");
  }
}
