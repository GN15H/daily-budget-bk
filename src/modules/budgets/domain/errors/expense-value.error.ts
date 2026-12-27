import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class ExpenseValueError extends DomainError {
  code: string = "INVALID_EXPENSE_VALUE";

  constructor() {
    super("Value must be a valid positive number");
  }
}
