import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class CategoryBudgetIdError extends DomainError {
  code: string = "INVALID_CATEGORY_BUDGET_ID";

  constructor() {
    super("Category budget id must not be empty");
  }
}
