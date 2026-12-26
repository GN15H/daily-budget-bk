import { DomainError } from "../domain-error.ts";

export class CategoryNotRelatedError extends DomainError {
  code: string = "NOT_RELATED_CATEGORY";

  constructor() {
    super("Category does not belong to budget");
  }
}
