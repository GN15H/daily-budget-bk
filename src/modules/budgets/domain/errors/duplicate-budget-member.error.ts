import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class DuplicateBudgetMemberError extends DomainError {
  code: string = "DUPLICATE_BUDGET_MEMBER";
  constructor() {
    super("Budget member already exists");
  }
}
