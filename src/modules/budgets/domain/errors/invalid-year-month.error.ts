import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class InvalidYearMonthError extends DomainError {
  code: string = "INVALID_YEAR_MONTH";
  constructor() {
    super("The year or month provided is not valid");
  }
}
