import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class ExpenseTagError extends DomainError {
  code: string = "INVALID_EXPENSE_TAG";

  constructor() {
    super("Tag must not be empty");
  }
}
