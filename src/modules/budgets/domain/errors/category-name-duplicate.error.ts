import { DomainError } from "../../../../shared/errors/domain-error.ts";

export class CategoryNameDuplicateError extends DomainError {
  code: string = "DUPLICATE_CATEGORY_NAME";

  constructor() {
    super("Category with same name already exists");
  }
}
