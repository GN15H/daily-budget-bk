import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class CategoryNotFoundError extends ApplicationError {
  code: string = "CATEGORY_NOT_FOUND";
  constructor() {
    super("Category not found");
  }
}
