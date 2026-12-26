import { DomainError } from "../domain-error.ts";

export class MonthBudgetValueError extends DomainError {
  code: string = "INVALID_MONTH_BUDGET_VALUE";

  constructor() {
    super("Budget value must be positive");
  }
}
