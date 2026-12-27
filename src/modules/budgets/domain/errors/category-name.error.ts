import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class CategoryNameError extends DomainError {
  code: string = "INVALID_CATEGORY_NAME";

  constructor() {
    super("Category name must not be empty");
  }
}
