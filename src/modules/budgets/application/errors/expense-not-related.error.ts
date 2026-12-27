import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class ExpenseNotRelatedError extends ApplicationError {
  code: string = "EXPENSE_NOT_RELATED";
  constructor() {
    super("Expense not month budget");
  }
}
