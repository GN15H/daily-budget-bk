import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class ExpenseDateError extends DomainError {
  code: string = "INVALID_EXPENSE_DATE";

  constructor() {
    super("Expense date cannot be greater thatn today");
  }
}
