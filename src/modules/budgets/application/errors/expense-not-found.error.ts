import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class ExpenseNotFoundError extends ApplicationError {
  code: string = "EXPENSE_NOT_FOUND";
  constructor() {
    super("Expense not found");
  }
}
