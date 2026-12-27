import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class BudgetWriteForbiddenError extends DomainError {
  code: string = "BUDGET_WRITE_FORBIDDEN";
  constructor() {
    super("Cannot modify budget");
  }
}
