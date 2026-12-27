import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class BudgetNameError extends DomainError {
  code: string = "INVALID_BUDGET_NAME";
  constructor() {
    super("Budget name must not be empty");
  }
}
