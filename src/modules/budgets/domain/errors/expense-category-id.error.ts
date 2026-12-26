import { DomainError } from "../domain-error.ts";

export class ExpenseCategoryIdError extends DomainError {
  code: string = "INVALID_EXPENSE_CATEGORY_ID";

  constructor() {
    super("Category must not be empty");
  }
}
