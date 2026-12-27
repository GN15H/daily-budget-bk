import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class MonthBudgetNotRelatedError extends ApplicationError {
  code: string = "MONTH_BUDGET_NOT_RELATED";
  constructor() {
    super("Month budget does not belong to budget");
  }
}
