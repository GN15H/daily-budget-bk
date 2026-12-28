import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class MonthBudgetDuplicateError extends ApplicationError {
  code: string = "MONTH_BUDGET_DUPLICATE";
  constructor() {
    super("Month budget already exists");
  }
}
