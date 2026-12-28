import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class BudgetNotOwnerError extends DomainError {
  code: string = "BUDGET_NOT_OWNER";
  constructor() {
    super("You are not owner of the budget");
  }
}
