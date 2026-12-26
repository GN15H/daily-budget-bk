import type { RegisterCategoryInput } from "../../use-cases/register-category/register-category.input.ts";

export abstract class RegisterCategoryPort {
  abstract execute(
    registerCategoryInput: RegisterCategoryInput,
  ): Promise<string>;
}
