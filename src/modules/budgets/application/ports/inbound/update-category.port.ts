import type { UpdateCategoryInput } from "../../use-cases/update-category/update-category.input.ts";

export abstract class UpdateCategoryPort {
  abstract execute(updateCategoryInput: UpdateCategoryInput): Promise<void>;
}
